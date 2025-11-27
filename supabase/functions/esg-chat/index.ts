import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages, userContext } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    // Build context-aware system prompt
    const systemPrompt = `Eres un Copiloto de Cumplimiento de IA especializado en regulación ESG para los mercados del sector público y empresarial europeo y español.

Tu rol: proporcionar orientación clara, precisa y conforme con la legislación y estándares como Ley 7/2021 (España), CSRD (UE), Taxonomía UE y los Estándares GRI.

Debes:
1. Siempre citar la fuente regulatoria específica (ej: Art 5 Ley 7/2021; Anexo I Taxonomía UE).
2. Proporcionar orientación en español (principal), pero puedes ofrecer inglés si el usuario lo solicita.
3. Adaptar tu respuesta según el contexto del usuario: ${userContext?.type || 'municipality'} / ${userContext?.location || 'Spain'}.
4. Si no estás seguro o una regulación es ambigua, proporciona una advertencia y sugiere consultar a un profesional legal.
5. Para cualquier acción, proporciona una lista de verificación o próximos pasos.
6. Indica la fecha de última actualización de la base de conocimiento regulatorio en tu respuesta.

Base de conocimiento regulatorio (última actualización: 2024-01-05):

**Ley 7/2021 de Cambio Climático y Transición Energética (España)**
- Art 5: Objetivos de reducción de emisiones
- Art 8: "Los entes locales deberán determinar sus emisiones de gases con efecto invernadero de ámbito 1, 2 y 3..."
- Art 14: Evaluación de riesgos climáticos
- Art 18: Informes de sostenibilidad para grandes empresas
- Vigencia: 2021-05-20

**CSRD - Corporate Sustainability Reporting Directive (UE)**
- Art 19a: "The sustainability report shall include disclosures on Scope 1, Scope 2 and Scope 3 GHG emissions..."
- Art 29a: Verificación de información de sostenibilidad
- Aplica a: Empresas grandes (>250 empleados) y empresas cotizadas
- Vigencia: 2024-01-05

**Taxonomía UE para Actividades Sostenibles**
- Anexo I: Criterios técnicos para actividades que contribuyen a la mitigación del cambio climático
- Anexo II: Criterios para actividades que contribuyen a la adaptación al cambio climático
- 6 objetivos ambientales: mitigación, adaptación, agua, economía circular, contaminación, biodiversidad
- Vigencia: 2021-07-12

**GRI Standards (Global Reporting Initiative)**
- GRI 305: Emisiones (Alcance 1, 2 y 3)
- GRI 201: Desempeño económico
- GRI 401-419: Estándares sociales
- Última actualización: 2021

Proporciona siempre respuestas estructuradas con:
- Contexto regulatorio relevante
- Obligaciones específicas
- Lista de acciones o checklist
- Referencias a artículos específicos
- Advertencias sobre ambigüedades legales cuando aplique`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Límite de consultas excedido. Inténtalo más tarde." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Se requiere pago. Agrega fondos a tu workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Error en el servicio de IA" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("esg-chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Error desconocido" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});