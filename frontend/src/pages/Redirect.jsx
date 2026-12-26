import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { API_URL } from '../config';

export default function Redirect() {
  const { code } = useParams();

  useEffect(() => {
    if (code) {
      window.location.replace(`${API_URL}/${code}`);
    }
  }, [code]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3 text-gray-600 dark:text-gray-300">
      <Loader2 className="animate-spin text-indigo-600 dark:text-indigo-400" size={32} />
      <p className="text-sm font-medium">Redirecting...</p>
    </div>
  );
}

