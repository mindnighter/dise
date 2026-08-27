import {
    Box,
    Slider,
    Stack,
    Typography,
} from "@mui/material";

type SlideControlProps = {
    setNumber: (value: number) => void;
    number: number | null;
};

export function SlideControl({
    setNumber,
    number,
}: SlideControlProps) {

    return (
        <Stack spacing={2}>
            <Box sx={{ px: 1 }}>
                <Slider
                    value={number ?? 0}
                    onChange={(event, value) => {
                        console.log("value", value);
                        if (typeof value === "number") {
                            setNumber(value);
                        }
                    }}
                    min={0}
                    max={100}
                    valueLabelDisplay={"on"}
                    valueLabelFormat={(value) => value}
                    sx={{
                        color: "#9c27b0",

                        "& .MuiSlider-thumb": {
                            width: 12,
                            height: 12,
                        },

                        "& .MuiSlider-track": {
                            border: "none",
                        },

                        "& .MuiSlider-rail": {
                            opacity: 1,
                        },

                        "& .MuiSlider-valueLabel": {
                            backgroundColor: "#555",
                        },
                    }}
                />

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                    }}
                >
                    <Typography variant="caption">
                        0
                    </Typography>

                    <Typography variant="caption">
                        100
                    </Typography>
                </Box>
            </Box>
        </Stack>
    );
}