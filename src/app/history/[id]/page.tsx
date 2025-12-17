"use client";

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
{/*интерфейс для элементов*/}
interface SummaryItem {
  id: number;
  url: string;
  summary: string;
  created_at: string;
}

export default function HistoryDetail() {
  const params = useParams();
  const id = params.id;
  
  const [item, setItem] = useState<SummaryItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        {/*получение элемента по id*/}
        const response = await fetch(`http://0.0.0.0:8000/api/history/${id}`);
        const data = await response.json();
        setItem(data);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchItem();
    }
  }, [id]);

  if (!item) {
    return (
      <div className="flex-1 bg-gray-50">
        <div className="mx-auto max-w-2xl px-4 py-12">
          <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
            <p className="text-center text-red-600">Error: {'Item not found'}</p>
            <Link href="/history">
            {/*кнопка назад к суммаризациям*/}
              <Button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
                Back to History
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
{/*вернет информацию о суммаризации*/}
  return (
    
    <div className="flex-1 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Summary Details
            </h1>
            <Link href="/history">
              <Button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
                Back to History
              </Button>
            </Link>
          </div>

          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="mb-4">
                <span className="font-bold text-lg">ID: </span>
                <span className="text-gray-700 text-lg">{item.id}</span>
              </div>
              
              <div className="mb-4">
                <span className="font-bold text-lg">URL: </span>
                <Link href={item.url} target="_blank" rel="noopener noreferrer" className="text-red-800 hover:underline text-lg break-all">
                  {item.url}
                </Link>
              </div>
              
              <div className="mb-4">
                <span className="font-bold text-lg">Date Created: </span>
                <span className="text-gray-700 text-lg">
                  {new Date(item.created_at).toLocaleString()}
                </span>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Full Summary:</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}