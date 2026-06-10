import { useState, useMemo, useEffect, useRef } from "react"
import { shuffle } from "@/utils/shuffle"

export function useSynonymGame(daten = []) {
    const [index, setIndex] = useState(0)
    const [selected, setSelected] = useState([])
    const [richtig, setRichtig] = useState(false)
    const [falsch, setFalsch] = useState(false)
    const [confetti, setConfetti] = useState(false)

    const timeoutRef = useRef(null)
    const current = daten[index]

    const correctWords = useMemo(
        () => Object.values(current?.syn ?? {}),
        [current]
    )

    const shuffledSynonyms = useMemo(() => {
        const all = daten.flatMap(d => Object.values(d.syn))
        return shuffle(all)
    }, [daten, index])

    useEffect(() => {
        if (selected.length === correctWords.length && correctWords.length > 0) {
            setConfetti(true)
            timeoutRef.current = setTimeout(next, 3800)
        }
        return () => clearTimeout(timeoutRef.current)
    }, [selected, correctWords])

    const selectWord = word => {
        if (!correctWords.includes(word)) return
        if (selected.includes(word)) return
        setSelected(prev => [...prev, word])
    }
    const satz = () => {
        if (daten[index].satz === undefined)
            return ("")
        return (daten[index].satz)
    }

    const next = () => {
        setIndex(i => (i < daten.length - 1 ? i + 1 : 0))
        reset()
    }

    const prev = () => {
        setIndex(i => Math.max(i - 1, 0))
        reset()
    }

    const reset = () => {
        setSelected([])
        setConfetti(false)
    }

    return {
        index,
        current,
        selected,
        correctWords,
        shuffledSynonyms,
        confetti,
        selectWord,
        satz,
        next,
        prev,

    }
}
