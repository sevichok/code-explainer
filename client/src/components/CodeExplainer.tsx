import { useState, type FC, FormEvent } from 'react';
import api from '../api/axios';

export const CodeExplainer: FC = () => {
    const [code, setCode] = useState<string>('');
    const [language, setLanguage] = useState<string>('javascript');
    const [loading, setLoading] = useState(false);
    const [explanation, setExplanation] = useState<string>('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setExplanation('');
        try {
            const res = await api.post('/api/explain', { code, language });
            setExplanation(res.data.explanation);
        } catch (err: any) {
            setExplanation('Ошибка: ' + (err?.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Code Explainer</h2>
            <form onSubmit={handleSubmit} className='form-content'>
                <select value={language} onChange={e => setLanguage(e.target.value)}>
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                </select>
                <textarea value={code} onChange={e => setCode(e.target.value)} rows={12} cols={80} />
                <br />
                <button type="submit" disabled={loading || !code}>
                    {loading ? 'Thinking...' : 'Explain'}
                </button>
            </form>

            <div>
                <h3>Explanation</h3>
                <pre style={{ whiteSpace: 'pre-wrap' }}>{explanation}</pre>
            </div>
        </div>
    );
};
