import styled from "styled-components";

export const Container = styled.div`
    padding: 2rem 1.5rem;
    max-width: 1400px;
    margin: 0 auto;
    min-height: 100vh;
    background: #f8f9fa;
    
    h1 {
        text-align: center;
        margin: 1.5rem 0 3rem 0;
        font-size: 2.5rem;
        color: #2c3e50;
        font-weight: 700;
        font-family: 'Segoe UI', Arial, sans-serif;
        
        span {
            color: #3498db;
        }
    }
`;

export const MovieList = styled.ul`
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 2rem;
    padding: 0;
    margin: 0;
    
    @media (max-width: 768px) {
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 1.5rem;
    }
    
    @media (max-width: 480px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
    }
`;

export const Movie = styled.li`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: white;
    border-radius: 12px;
    padding: 1.2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    border: 1px solid #eaeaea;
    
    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        
        img {
            opacity: 0.9;
        }
    }
    
    img {
        width: 100%;
        height: 280px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 1rem;
        transition: opacity 0.3s ease;
    }
    
    span {
        font-weight: 600;
        font-size: 0.95rem;
        text-align: center;
        color: #2c3e50;
        margin-bottom: 1.2rem;
        line-height: 1.4;
        flex-grow: 1;
        display: flex;
        align-items: center;
        min-height: 48px;
    }
    
    a {
        width: 100%;
        text-decoration: none;
    }
`;

export const Btn = styled.button`
    width: 100%;
    padding: 0.8rem;
    border: none;
    border-radius: 8px;
    color: white;
    background: #3498db;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
        background: #2980b9;
        transform: translateY(-2px);
    }
    
    &:active {
        transform: translateY(0);
    }
`;

export const FilterContainer = styled.div`
    margin-bottom: 3rem;
    background: white;
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    border: 1px solid #eaeaea;
`;

export const FilterHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
    
    h2 {
        margin: 0;
        font-size: 1.3rem;
        color: #2c3e50;
        font-weight: 600;
        
        span {
            color: #3498db;
            margin-left: 0.5rem;
        }
    }
`;

export const ClearFilters = styled.button`
    background: #e74c3c;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    &:hover {
        background: #c0392b;
    }
`;

export const GenreFilter = styled.div`
    margin-bottom: 1.5rem;
    position: relative;
    
    .genre-scroll-container {
        display: flex;
        overflow-x: auto;
        gap: 0.8rem;
        padding: 0.5rem 0;
        scroll-behavior: smooth;
        
        &::-webkit-scrollbar {
            height: 6px;
        }
        
        &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 3px;
        }
        
        &::-webkit-scrollbar-thumb {
            background: #bdc3c7;
            border-radius: 3px;
        }
        
        &::-webkit-scrollbar-thumb:hover {
            background: #95a5a6;
        }
    }
    
    .scroll-btn {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: white;
        border: 1px solid #ddd;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 10;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
        
        &:hover {
            background: #f8f9fa;
            border-color: #3498db;
        }
        
        &.left {
            left: -15px;
        }
        
        &.right {
            right: -15px;
        }
    }
`;

export const GenreLabel = styled.label`
    background: white;
    color: #555;
    padding: 0.7rem 1.2rem;
    border-radius: 20px;
    border: 2px solid #e0e0e0;
    cursor: pointer;
    user-select: none;
    font-size: 0.9rem;
    font-weight: 500;
    white-space: nowrap;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    transition: all 0.3s ease;
    
    input {
        cursor: pointer;
        width: 16px;
        height: 16px;
        accent-color: #3498db;
        margin: 0;
    }
    
    &:hover {
        border-color: #3498db;
        transform: translateY(-1px);
    }
    
    &:has(input:checked) {
        background: #3498db;
        color: white;
        border-color: #3498db;
        
        input {
            accent-color: white;
        }
    }
`;

export const LoadingContainer = styled.div`
    text-align: center;
    padding: 4rem 2rem;
    
    p {
        font-size: 1.1rem;
        color: #7f8c8d;
        margin: 0;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        
        &::after {
            content: "";
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 2px solid #3498db;
            border-radius: 50%;
            border-top-color: transparent;
            animation: spin 1s linear infinite;
        }
    }
    
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
`;

export const NoResults = styled.div`
    text-align: center;
    padding: 3rem 2rem;
    background: #f8f9fa;
    border-radius: 12px;
    margin: 2rem 0;
    border: 1px dashed #ddd;
    
    p {
        font-size: 1.1rem;
        margin: 0;
        color: #7f8c8d;
        font-weight: 500;
        line-height: 1.6;
        
        &::before {
            content: "🎬";
            font-size: 2.5rem;
            display: block;
            margin-bottom: 1rem;
        }
    }
`;

export const SelectedGenres = styled.div`
    margin-top: 1.2rem;
    padding: 0.8rem 1rem;
    background: #f8f9fa;
    border-radius: 8px;
    border-left: 4px solid #3498db;
    
    small {
        color: #555;
        font-weight: 500;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        
        &::before {
            content: "👉";
            font-size: 1rem;
        }
    }
`;