import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Calendar, AlertCircle } from "lucide-react";

interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

interface NewsResponse {
  articles: NewsArticle[];
}

export default function News() {
  useEffect(() => {
    document.title = "Новости - ПенсионныйФонд.РФ";
  }, []);

  const { data: newsData, isLoading, error } = useQuery({
    queryKey: ["/api/news"],
    queryFn: async (): Promise<NewsResponse> => {
      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      
      if (!apiKey) {
        throw new Error("API ключ NewsAPI не настроен");
      }

      const response = await fetch(
        `https://newsapi.org/v2/everything?q=pension OR пенсионный фонд&language=ru&sortBy=publishedAt&pageSize=12&apiKey=${apiKey}`
      );

      if (!response.ok) {
        throw new Error("Не удалось загрузить новости");
      }

      return response.json();
    },
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getPlaceholderImage = () => {
    return "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200";
  };

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Новости пенсионной системы
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Актуальные новости и обновления в сфере пенсионного обеспечения России
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <Skeleton className="w-full h-48" />
                <div className="p-6">
                  <Skeleton className="w-full h-6 mb-3" />
                  <Skeleton className="w-3/4 h-4 mb-4" />
                  <Skeleton className="w-full h-16 mb-4" />
                  <Skeleton className="w-32 h-8" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Не удалось загрузить новости
            </h3>
            <p className="text-slate-600 mb-4">
              {error instanceof Error ? error.message : "Произошла ошибка при загрузке новостей"}
            </p>
            <p className="text-sm text-slate-500">
              Убедитесь, что API ключ NewsAPI настроен в переменных окружения (VITE_NEWS_API_KEY)
            </p>
          </div>
        )}

        {/* News Grid */}
        {newsData && newsData.articles && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.articles
              .filter(article => article.title && article.title !== "[Removed]")
              .map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.urlToImage || getPlaceholderImage()}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = getPlaceholderImage();
                      }}
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-slate-500 mb-3">
                      <Calendar size={14} className="mr-1" />
                      {formatDate(article.publishedAt)}
                      {article.source?.name && (
                        <>
                          <span className="mx-2">•</span>
                          <span>{article.source.name}</span>
                        </>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    
                    {article.description && (
                      <p className="text-slate-600 mb-4 line-clamp-3">
                        {article.description}
                      </p>
                    )}
                    
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => window.open(article.url, "_blank")}
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Читать далее
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Empty State */}
        {newsData && newsData.articles && newsData.articles.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Новости не найдены
            </h3>
            <p className="text-slate-600">
              В данный момент нет доступных новостей по пенсионной тематике
            </p>
          </div>
        )}
      </div>
    </div>
  );
}