// components/ui/SearchBar.tsx
'use client';

import { useState } from 'react';
import { TextField, InputAdornment, Popper, Paper, List, ListItem, ListItemText, Box, CircularProgress } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/lib/hooks/useDebounce';

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const router = useRouter();
  const debouncedSearch = useDebounce(searchTerm, 500);

  const handleSearch = async (value: string) => {
    if (value.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    // Mock search - replace with actual API call
    setTimeout(() => {
      setResults([
        { id: 1, title: 'The Midnight Library', author: 'Matt Haig' },
        { id: 2, title: 'Atomic Habits', author: 'James Clear' },
      ]);
      setLoading(false);
    }, 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      setOpen(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <TextField
        fullWidth
        size="small"
        placeholder="Search books, authors..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          handleSearch(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          sx: { borderRadius: '30px', bgcolor: 'background.default' },
        }}
      />
      <Popper open={open && results.length > 0} anchorEl={document.activeElement} placement="bottom-start" style={{ width: '400px', zIndex: 1300 }}>
        <Paper sx={{ mt: 1, maxHeight: 300, overflow: 'auto' }}>
          {loading ? (
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <CircularProgress size={24} />
            </Box>
          ) : (
            <List>
              {results.map((result: any) => (
                <ListItem
                  key={result.id}
                  component="a"
                  href={`/books/${result.id}`}
                  onClick={() => setOpen(false)}
                >
                  <ListItemText primary={result.title} secondary={result.author} />
                </ListItem>
              ))}
            </List>
          )}
        </Paper>
      </Popper>
    </form>
  );
}