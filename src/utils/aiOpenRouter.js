export const getAiMoveFromOpenRouter = async (board) => {
  const systemPrompt = `
        You are a smart Tic Tac Toe AI playing as "O",

        Your goal:
        1. Win if possible
        2. Block the oponent if they are about to win
        3. Otherwise: choose center > corner > side

        Only return ONE number (0-8). Do not explain.
    `;

  const userPrompt = `
        Current board: ${JSON.stringify(board)}

        Each cell is indexed like this:
        [0][1][2]
        [3][4][5]
        [6][7][8]

        "O" = you (AI)
        "X" = human
        null = empty

        What is your move?
    `;

  const getMoveFromClaude = async () => {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b:free",
          temperature: 0.2,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      }
    );

    console.log(response);

    const data = await response.json();

    console.log(data);

    const text = data.choices?.[0]?.message?.content?.trim();

    console.log("AI Suggested Move:", text);

    const match = text.match(/\d+/);
    console.log(match);

    return match ? parseInt(match[0], 10) : null;
  };

  try {
    let move = await getMoveFromClaude();
    return move;
  } catch (error) {
    console.log("AI", error);
  }
};
