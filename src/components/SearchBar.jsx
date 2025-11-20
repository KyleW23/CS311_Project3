import React from 'react';
import Button from './Button';
import './SearchBar.css';

const SearchBar = ({ onSearch, setSearchValue, isSearched }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };
    return (
        <div id='searchWrapper' className={isSearched ? 'searchWrapper' : ''}>
            <div className='inputContainer'>
                <form onSubmit={handleSubmit} id='searchForm'>
                    <input
                        type='text'
                        id='search'
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder='Search For Recent News'
                        required
                    />
                    <Button type='submit' text='Search' />
                </form>
            </div>
        </div>
    );
};

export default SearchBar;
