import {
    Button,
} from "@mui/material";

type PlayButtonProps = {
    onClick: () => void;
};

export function PlayButton({ onClick }: PlayButtonProps) {
    return (
        <Button
            onClick={onClick}
            variant="contained"
            size="large"
            sx={{
                backgroundColor: "#a63eb9",
                "&:hover": {
                    backgroundColor: "#be56d1",
                },
            }}
        >
            Play
        </Button>
    );
}