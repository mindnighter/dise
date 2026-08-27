"use client";

import { useRef, useState } from "react";

import {
    Box,
    Container,
    Stack,
} from "@mui/material";

import { RadioControl } from "./components/radioControl";
import { SlideControl } from "./components/slideControl";
import { PlayButton } from "./components/playButton";
import { History } from "./components/history";
import { GameResult } from "./components/gameResult";

import { Condition, Game } from "@/types/game";

export default function Home() {
    const [number, setNumber] = useState<number>(0);
    const [condition, setCondition] = useState<Condition>("over");
    const [result, setResult] = useState<number | null>(null);
    const [history, setHistory] = useState<Game[]>([]);
    const [showResult, setShowResult] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handlePlay = () => {
        if (number === null) {
            return;
        }

        const diceResult = Math.floor(Math.random() * 100) + 1;

        const isSuccessStatus =
            condition === "over"
                ? diceResult <= number
                : diceResult >= number;

        setIsSuccess(isSuccessStatus);

        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
        }

        setResult(diceResult);
        setShowResult(true);

        timerRef.current = setTimeout(() => {
            setShowResult(false);
            timerRef.current = null;
        }, 1500);

        const game: Game = {
            id: Date.now().toString(),
            result: diceResult,
            number,
            condition,
            isSuccess: isSuccessStatus,
            timestamp: Date.now(),
        };

        setHistory((prevHistory) =>
            [game, ...prevHistory].slice(0, 10)
        );
    };

    return (
        <Box sx={{ minHeight: "100vh", py: 10 }}>
            <Container maxWidth="sm">
                <Stack spacing={4}>
                    <Stack spacing={3}>
                        <GameResult
                            result={result}
                            number={number}
                            showResult={showResult}
                            isSuccess={isSuccess}
                        />

                        <RadioControl
                            condition={condition}
                            onChange={setCondition}
                        />

                        <SlideControl
                            setNumber={setNumber}
                            number={number}
                        />

                        <PlayButton onClick={handlePlay} />
                    </Stack>

                    <History history={history} />
                </Stack>
            </Container>
        </Box>
    );
}