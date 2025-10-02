import { useState, useEffect } from 'react';
import data from '../data/texts.json';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import Results from '../components/Results';

type Paragraph = {
  id: number;
  text: string;
};

type WordCountOption = keyof typeof data.paragraphs;

export default function Home() {
  const [wordCount, setWordCount] = useState<WordCountOption>('50');
  const [targetParagraph, setTargetParagraph] = useState<Paragraph | null>(null);
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);
  const [timeTaken, setTimeTaken] = useState<number | null>(null);
  const [typos, setTypos] = useState<number | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [comparisonResult, setComparisonResult] = useState<
    { word: string; typed: string; isCorrect: boolean }[]
  >([]);


  useEffect(() => {
    const options = data.paragraphs[wordCount];
    const randomIndex = Math.floor(Math.random() * options.length);
    const selected = options[randomIndex];

    // Extract only id and text
    const minimalParagraph: Paragraph = {
      id: selected.id,
      text: selected.text,
    };

    setTargetParagraph(minimalParagraph);
    setTypedText('');
    setStartTime(null);
    setWpm(null);
  }, [wordCount]);

  const generateParagraph = () => {
    const options = data.paragraphs[wordCount];
    const randomIndex = Math.floor(Math.random() * options.length);
    const selected = options[randomIndex];

    const minimalParagraph: Paragraph = {
      id: selected.id,
      text: selected.text,
    };

    setTargetParagraph(minimalParagraph);
    setTypedText('');
    setStartTime(null);
    setWpm(null);
  };


  const handleTyping = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;

    // Start timer only on first character
    if (!startTime && value.length === 1) {
      setStartTime(Date.now());
    }

    setTypedText(value);

    if (targetParagraph && value === targetParagraph.text && startTime !== null) {
      const endTime = Date.now();
      const timeTaken = (endTime - startTime) / 1000;
      const wordsTyped = targetParagraph.text.split(' ').length;
      const calculatedWPM = Math.round((wordsTyped / timeTaken) * 60);

      const comparison = getWordComparison(value, targetParagraph.text);
      const typos = comparison.filter((entry) => !entry.isCorrect).length;
      const accuracy = Math.round(((comparison.length - typos) / comparison.length) * 100);

      setTimeTaken(timeTaken);
      setWpm(calculatedWPM);
      setTypos(typos);
      setAccuracy(accuracy);
      setComparisonResult(comparison);
    }
  };


  const handleSubmit = () => {
    if (!startTime) {
      alert('Start typing before submitting!');
      return;
    }

    if (targetParagraph) {
      const endTime = Date.now();
      const timeTaken = (Date.now() - startTime) / 1000;
      const wordsTyped = targetParagraph.text.split(' ').length;
      const calculatedWPM = Math.round((wordsTyped / timeTaken) * 60);
      const comparison = getWordComparison(typedText, targetParagraph.text);
      const typos = comparison.filter((entry) => !entry.isCorrect).length;
      const accuracy = Math.round(((comparison.length - typos) / comparison.length) * 100);

      setTimeTaken(timeTaken);
      setTypos(typos);
      setAccuracy(accuracy);
      setComparisonResult(comparison);
      setWpm(calculatedWPM);
    }
  };

  const getWordComparison = (typed: string, target: string) => {
    const typedWords = typed.trim().split(/\s+/);
    const targetWords = target.trim().split(/\s+/);

    return targetWords.map((word, index) => {
      const typedWord = typedWords[index] || '';
      const isCorrect = word === typedWord;

      return {
        word,
        typed: typedWord,
        isCorrect,
      };
    });
  };

  // Progress Bar Logic
  const getProgress = (): number => {
    if (!targetParagraph) return 0;

    const typedWords = typedText.trim().split(/\s+/).filter(Boolean);
    const totalWords = targetParagraph.text.trim().split(/\s+/).length;

    const progress = Math.min((typedWords.length / totalWords) * 100, 100);
    return Math.round(progress);
  };


  const blockClipboard = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
  };


  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: 'auto' }}>
      <h1>Typing Speed Test</h1>

      <label>
        Select Word Count:{' '}
        <select value={wordCount} onChange={(e) => setWordCount(e.target.value as WordCountOption)}>
          {Object.keys(data.paragraphs).map((count) => (
            <option key={count} value={count}>
              {count} words
            </option>
          ))}
        </select>
      </label>
      <br />
      <label>
        Select Mode
        <select>
          <option value="practice">Practice</option>
          <option value="strict">Strict</option>
          <option value="chaotic">Chaotic</option>
          <option value="invisible">Invisible</option>  
        </select>
      </label>
      <div id="target-container">
        {targetParagraph && (
          <>
            <p style={{ marginTop: '1rem', padding: '1rem' }}>
              {targetParagraph.text}
            </p>
            <small id="word-count">
              <strong>Word Count:</strong> {targetParagraph.text.split(' ').length}
            </small>
          </>
        )}
      </div>
       <button className="bg-blue-500" id="regenerate-button" onClick={generateParagraph}>Regenerate</button>
      
      <ProgressBar progress={getProgress()} />

      <textarea
        value={typedText}
        onChange={handleTyping}
        onCopy={blockClipboard}
        onPaste={blockClipboard}
        onCut={blockClipboard}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            e.stopPropagation();
          }
          // Allows triggering submit on Cmd+Enter (Mac) or Ctrl+Enter (Windows/Linux)
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
          }
        }}

        autoCorrect="off"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        inputMode="none"
        placeholder="Start typing here..."
        rows={6}
        style={{ width: '100%', marginTop: '1rem' }}
      />

      <button id="submit-text" onClick={handleSubmit}>Submit</button>
      
      <div id="comparison">
        {comparisonResult.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Word-by-Word Comparison:</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {comparisonResult.map((entry, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: entry.isCorrect ? '#d4edda' : '#f8d7da',
                    color: entry.isCorrect ? '#155724' : '#721c24',
                    padding: '0.2rem 0.4rem',
                    borderRadius: '4px',
                  }}
                >
                  {entry.typed || <i>_</i>}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <Results
        wpm={wpm}
        timeTaken={timeTaken}
        typos={typos}
        accuracy={accuracy}
      />
    </main>
  );
}