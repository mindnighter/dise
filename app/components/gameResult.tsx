import {
    Alert,
    AlertTitle,
    Box,
} from "@mui/material";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineOutlined";

type GameResultProps = {
    result: number | null;
    number: number | null;
    showResult: boolean;
    isSuccess: boolean;
};

export function GameResult({
    result,
    number,
    showResult,
    isSuccess,
}: GameResultProps) {
    const hasResult = result !== null && number !== null;

    const getResultMessage = () => {
        console.log("hasResult ", hasResult, "        isSuccess ", isSuccess);
        if (!hasResult) {
            return "";
        }

        if (result > number) {
            return "Number was higher";
        }

        if (result < number) {
            return "Number was lower";
        }

        return "Number was equal";
    };

    return (
        <>
            <Box
                sx={{
                    textAlign: "center",
                    fontSize: "100px",
                    backgroundColor: "#eeeff3",
                    height: "228px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {result ?? "Select a number"}
            </Box>

            {showResult && hasResult && (
                <Box
                    key={result}
                    sx={{
                        position: "fixed",
                        top: 20,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "90%",
                        maxWidth: "700px",
                        zIndex: 9999,

                        animation: "resultAlert 1500ms ease forwards",

                        "@keyframes resultAlert": {
                            "0%": {
                                opacity: 0,
                                transform: "translate(-50%, -20px)",
                            },
                            "15%": {
                                opacity: 1,
                                transform: "translate(-50%, 0)",
                            },
                            "75%": {
                                opacity: 1,
                                transform: "translate(-50%, 0)",
                            },
                            "100%": {
                                opacity: 0,
                                transform: "translate(-50%, -20px)",
                            },
                        },
                    }}
                >
                    <Alert
                        severity={isSuccess ? "success" : "error"}
                        icon={
                            isSuccess ? (
                                <CheckCircleOutlineIcon fontSize="inherit" />
                            ) : (
                                <ErrorOutlineIcon fontSize="inherit" />
                            )
                        }
                        sx={{
                            width: "100%",
                            borderRadius: 0,
                            alignItems: "center",
                        }}
                    >
                        <AlertTitle>
                            {isSuccess ? "You won" : "You lost"}
                        </AlertTitle>

                        {getResultMessage()}
                    </Alert>
                </Box>
            )}
        </>
    );
}