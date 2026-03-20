export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat") || "21.4225"; // Default to Mecca
  const lon = searchParams.get("lon") || "39.8262";

  try {
    // Aladhan API is a common free API for prayer times
    const res = await fetch(
      `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`,
    );
    const data = await res.json();
    return Response.json(data.data);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch prayer times" },
      { status: 500 },
    );
  }
}
