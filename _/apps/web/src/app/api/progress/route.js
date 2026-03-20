import sql from "@/app/api/utils/sql";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return Response.json({ error: "User ID is required" }, { status: 400 });
  }

  try {
    const progress = await sql`
      SELECT * FROM user_progress 
      WHERE user_id = ${userId} 
      ORDER BY date DESC
    `;
    return Response.json(progress);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch progress" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { userId, date, fastingStatus, prayersCompleted, quranProgress } =
      body;

    const result = await sql`
      INSERT INTO user_progress (user_id, date, fasting_status, prayers_completed, quran_progress)
      VALUES (${userId}, ${date}, ${fastingStatus}, ${prayersCompleted}, ${quranProgress})
      ON CONFLICT (user_id, date) 
      DO UPDATE SET 
        fasting_status = EXCLUDED.fasting_status,
        prayers_completed = EXCLUDED.prayers_completed,
        quran_progress = EXCLUDED.quran_progress
      RETURNING *
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to update progress" },
      { status: 500 },
    );
  }
}
