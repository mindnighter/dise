import { Box, Stack, Typography } from "@mui/material";

import type { Game } from "@/types/game";

type HistoryProps = {
    history: Game[];
};

export function History({ history }: HistoryProps) {
    return (
        <Stack spacing={2}>
            {history.length === 0 ? (
                <></>
                
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr 1fr",
                    }}
                >

                    <Typography variant="caption">
                        Time
                    </Typography>

                    <Typography variant="caption">
                        Guess
                    </Typography>

                    <Typography variant="caption">
                        Result
                    </Typography>


                    {history.map((game) => (
                        <Box
                            key={game.id}
                            sx={{
                                display: "contents",
                            }}
                        >
                            <Typography
                                variant="body2"
                                sx={{
                                    py: 1,
                                    borderBottom: "1px solid #eeeff3",
                                }}
                            >
                                {new Date(game.timestamp).toLocaleTimeString()}
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{
                                    py: 1,
                                    borderBottom: "1px solid #eeeff3",
                                }}
                            >
                                {game.condition === "over"
                                    ? `Over ${game.number}`
                                    : `Under ${game.number}`}
                            </Typography>

                            <Typography
                                variant="body2"
                                sx={{
                                    py: 1,
                                    borderBottom: "1px solid #eeeff3",
                                    color: game.isSuccess
                                        ? "success.main"
                                        : "error.main",
                                }}
                            >
                                {game.result}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            )}
        </Stack>
    );
}