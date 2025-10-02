import React from 'react';

type ResultProps = {
    wpm: number | null;
    timeTaken: number | null;
    typos: number | null;
    accuracy: number | null;
};

const Results: React.FC<ResultProps> = ({ wpm, timeTaken, typos, accuracy }) => {
    if (wpm === null) return null;

    return (
        <div id="results" style={{ marginTop: '1rem' }}>
        <strong>Words Per Minute:</strong> {wpm} <br />
        <strong>Time Taken:</strong>{' '}
        {timeTaken !== null ? `${timeTaken.toFixed(2)} seconds` : '—'} <br />
        <strong>Typos:</strong> {typos} <br />
        <strong>Accuracy:</strong> {accuracy}%
        </div>
    );
};

export default Results;
