import React, { useState } from 'react';
import SearchBar from './SearchBar';
import './Articles.css';

const Articles = () => {
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState(null);
    const [searchValue, setSearchValue] = useState('');
    const [isSearched, setIsSearched] = useState(false);

    const getArticles = async (search) => {
        if (!search.trim()) {
            return {
                error: true,
                message: 'User needs an input',
            };
        }
        try {
            const response = await fetch(import.meta.env.VITE_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'getArticles',
                    keyword: search.trim(),
                    keywordSearchMode: 'exact',
                    sourceLocationUri:
                        'http://en.wikipedia.org/wiki/United_States',
                    ignoreSourceGroupUri: 'paywall/paywalled_sources',
                    lang: 'eng',
                    articlesPage: 1,
                    articlesCount: 30,
                    articlesSortBy: 'rel',
                    articlesSortByAsc: false,
                    dataType: ['news', 'pr'],
                    forceMaxDataTimeWindow: 31,
                    isDuplicate: 'skipDuplicates',
                    resultType: 'articles',
                    apiKey: import.meta.env.VITE_API_KEY,
                }),
            });

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error: ', error);
            return {
                error: true,
                message: error.message,
            };
        }
    };

    const handleSearch = async () => {
        setIsSearched(true);

        const data = await getArticles(searchValue);
        if (data.error) {
            setError(data.message);
            return;
        }

        const results = data.articles.results;
        if (!results || results.length === 0) {
            setError('No articles found');
            return;
        }

        setArticles(results);
    };

    return (
        <div>
            {isSearched && <h1 className='name'>Relevant Articles</h1>}
            <SearchBar
                onSearch={handleSearch}
                setSearchValue={setSearchValue}
                isSearched={isSearched}
            />
            <div id='results'>
                {error && (
                    <p className='error'>Failed to load articles: {error}</p>
                )}
                {articles.map((article, index) => (
                    <a
                        key={index}
                        href={article.url}
                        target='_blank'
                        className='articleLink'
                    >
                        <div className='articleCard'>
                            <div className='left'>
                                <img
                                    src={article.image}
                                    alt={`Image from article: ${article.title}`}
                                />
                            </div>
                            <div className='middle'>
                                <h1 className='title'>{article.title}</h1>
                                <p className='description'>{article.body}</p>
                            </div>
                            <div className='right'>
                                <p className='source'>{article.source.title}</p>
                                <p className='time'>{article.date}</p>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default Articles;
