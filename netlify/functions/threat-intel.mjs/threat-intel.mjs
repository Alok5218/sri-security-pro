
export default async () => {
  try {
    const response = await fetch(
      "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
    );

    if (!response.ok) {
      throw new Error("CISA HTTP " + response.status);
    }

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=900"
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      error: "Threat feed unavailable",
      message: error.message
    }), {
      status: 502,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
};
