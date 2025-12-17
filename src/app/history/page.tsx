"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

{/*Интерфейс для выдачи информации на сайт с БД*/}
interface SummaryItem {
  id: number;
  url: string;
  created_at: string;
}

export default function History() {
  const [items, setItems] = useState<SummaryItem[]>([]);{/*это для элементов БД*/}
  const [loading, setLoading] = useState(true);{/*статус загрузки ну и для ошибок*/}

  useEffect(() => {
    const fetchData = async () => {
      try {
        {/*заполучение данных с сервера где БД*/}
        const response = await fetch("http://127.0.0.1:8000/api/history");
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex-1 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-center text-3xl font-bold text-gray-900">
            History - All Summaries
          </h1>
          {/*Отрисовка блоков под имеющиеся сумаризации*/}
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="mb-2">
                    <span className="font-bold">URL: </span>
                    <Link href={item.url} target="_blank" rel="noopener noreferrer" className="text-red-800 hover:underline">
                      {item.url}
                    </Link>
                  </div>

                  <div className="mb-2">
                    <span className="font-bold">Date: </span>
                    <span className="text-gray-700">
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>
                {/*кнопка перехода для просмотра информации о суммаризации*/}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <Link href={`/history/${item.id}`}>
                      <Button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
                        Show Full Summary
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
}