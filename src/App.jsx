import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Search, Home, Library, Heart, ListMusic, PlusCircle, CheckCircle2, User, Mail, Lock, LogOut, Settings, UserCircle, AlertCircle, Loader2, Trash2, Plus, Music } from 'lucide-react';
import './index.css';

const MOCK_SONGS = [
  { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', preview_url: null, votes: 15, votedBy: [], cover: 'https://e-cdns-images.dzcdn.net/images/cover/fd00ebd6d30d7253f813dba3bb1c66a9/500x500-000000-80-0-0.jpg' },
  { id: 2, title: 'As It Was', artist: 'Harry Styles', duration: '2:47', preview_url: null, votes: 12, votedBy: [], cover: 'https://e-cdns-images.dzcdn.net/images/cover/b0e936124f59e669ddba02ebe5893f95/500x500-000000-80-0-0.jpg' },
  { id: 3, title: 'Cruel Summer', artist: 'Taylor Swift', duration: '2:58', preview_url: null, votes: 10, votedBy: [], cover: 'https://e-cdns-images.dzcdn.net/images/cover/6111c5ab9729c8eac47883e4e50e9cf8/500x500-000000-80-0-0.jpg' },
];

const RECOMMENDED_SONGS = [
  // Hip Hop
  { id: 101, title: "God's Plan", artist: 'Drake', genre: 'Hip Hop', duration: '3:18', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/b69d3bcbd130ad4cc9259de543889e30/500x500-000000-80-0-0.jpg' },
  // Rock
  { id: 102, title: 'Bohemian Rhapsody', artist: 'Queen', genre: 'Rock', duration: '5:55', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/8b8fc5d117f9357b79f0a0a410a170e8/500x500-000000-80-0-0.jpg' },
  // Sertanejo
  { id: 104, title: 'Nosso Quadro', artist: 'Ana Castela', genre: 'Sertanejo', duration: '2:53', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/1066b42c6c8535dc1530592db59d9ccc/500x500-000000-80-0-0.jpg' },
  // Pop
  { id: 105, title: 'Anti-Hero', artist: 'Taylor Swift', genre: 'Pop', duration: '3:20', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/f571cb780b339ec087201b1cea53c3d9/500x500-000000-80-0-0.jpg' },
  // R&B
  { id: 106, title: 'Kill Bill', artist: 'SZA', genre: 'R&B', duration: '2:33', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/a3c3b409f0d5bd781821ec0fd79d5b15/500x500-000000-80-0-0.jpg' },
  // Pop
  { id: 107, title: 'Flowers', artist: 'Miley Cyrus', genre: 'Pop', duration: '3:20', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/98610629a40996b61b3d24bd5ab8c2e1/500x500-000000-80-0-0.jpg' },
  // Eletrônica
  { id: 108, title: 'Wake Me Up', artist: 'Avicii', genre: 'Eletrônica', duration: '4:07', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/ec97306735b46ec334e0ce562290775b/500x500-000000-80-0-0.jpg' },
  // Rock
  { id: 109, title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', genre: 'Rock', duration: '4:32', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/64e54e307bd5e2bdb27ffeb662fd910d/500x500-000000-80-0-0.jpg' },
  // R&B
  { id: 110, title: 'Starboy', artist: 'The Weeknd', genre: 'R&B', duration: '3:50', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/134778e4c4f19ea71c82408300925a9a/500x500-000000-80-0-0.jpg' },
  // K-Pop
  { id: 111, title: 'Dynamite', artist: 'BTS', genre: 'K-Pop', duration: '3:19', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/a4cd18eed9833c7d10fc7a830573bf23/500x500-000000-80-0-0.jpg' },
  // Rock
  { id: 114, title: 'In the End', artist: 'Linkin Park', genre: 'Rock', duration: '3:36', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/033a271b5ec10842c287827c39244fb5/500x500-000000-80-0-0.jpg' },
  // Rock
  { id: 115, title: 'Believer', artist: 'Imagine Dragons', genre: 'Rock', duration: '3:24', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/247b228179aea3b083eef43522b78b45/500x500-000000-80-0-0.jpg' },
  // Hip Hop
  { id: 116, title: 'Sicko Mode', artist: 'Travis Scott', genre: 'Hip Hop', duration: '5:12', preview_url: null, youtube_url: null, cover: 'https://e-cdns-images.dzcdn.net/images/cover/7df7ac6028591a5622f24cf32a555510/500x500-000000-80-0-0.jpg' },
];

const CATEGORIES = ['Tudo', 'Pop', 'Hip Hop', 'Rock', 'Eletrônica', 'R&B', 'Sertanejo', 'K-Pop'];

const formatDuration = (ms) => {
  if (!ms) return '0:00';
  const minutes = Math.floor(ms / 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(0);
  return minutes + ":" + (seconds < 10 ? '0' : '') + seconds;
};

const getYouTubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};


function App() {
  const [songs, setSongs] = useState(() => {
    const savedSongs = localStorage.getItem('school_radio_songs');
    return savedSongs ? JSON.parse(savedSongs) : MOCK_SONGS;
  });
  const [currentSong, setCurrentSong] = useState(() => {
    const savedSongs = localStorage.getItem('school_radio_songs');
    const list = savedSongs ? JSON.parse(savedSongs) : MOCK_SONGS;
    return list[0] || null;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState('home'); 
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Audio Ref for playing Spotify Previews
  const audioRef = useRef(null);
  
  // Search state
  const [selectedCategory, setSelectedCategory] = useState('Tudo');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Spotify Integration State
  const [spotifyToken, setSpotifyToken] = useState('');
  const [spotifyResults, setSpotifyResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [spotifyError, setSpotifyError] = useState('');

  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState('register');
  const [authError, setAuthError] = useState('');

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  // Library & Save System State
  const [likedSongs, setLikedSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null); // Playlist object or 'likes' string
  const [isCreatePlaylistOpen, setIsCreatePlaylistOpen] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showAddToPlaylistMenu, setShowAddToPlaylistMenu] = useState(null); // holds song ID
  const [likeModalSong, setLikeModalSong] = useState(null);
  const [newPlaylistNameFromLike, setNewPlaylistNameFromLike] = useState('');

  // 1. Load user from local storage on init
  useEffect(() => {
    const loggedUser = localStorage.getItem('school_radio_current_user');
    if (loggedUser) {
      const parsedUser = JSON.parse(loggedUser);
      setCurrentUser(parsedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // Save songs to local storage when changed
  useEffect(() => {
    localStorage.setItem('school_radio_songs', JSON.stringify(songs));
  }, [songs]);

  // Load User Library (liked songs and playlists) on login/user change
  useEffect(() => {
    if (currentUser) {
      const savedLikes = localStorage.getItem(`school_radio_liked_${currentUser.email}`);
      if (savedLikes) {
        setLikedSongs(JSON.parse(savedLikes));
      } else {
        setLikedSongs([]);
      }

      const savedPlaylists = localStorage.getItem(`school_radio_playlists_${currentUser.email}`);
      if (savedPlaylists) {
        setPlaylists(JSON.parse(savedPlaylists));
      } else {
        setPlaylists([]);
      }
    } else {
      setLikedSongs([]);
      setPlaylists([]);
    }
  }, [currentUser]);

  // Helper function to update/save liked songs
  const saveLikedSongs = (newLiked) => {
    setLikedSongs(newLiked);
    if (currentUser) {
      localStorage.setItem(`school_radio_liked_${currentUser.email}`, JSON.stringify(newLiked));
    }
  };

  // Helper function to update/save playlists
  const savePlaylists = (newPlaylists) => {
    setPlaylists(newPlaylists);
    if (currentUser) {
      localStorage.setItem(`school_radio_playlists_${currentUser.email}`, JSON.stringify(newPlaylists));
    }
  };

  // Toggle Liked Song
  const toggleLikeSong = (song) => {
    const exists = likedSongs.find(s => s.id === song.id);
    let newLikes;
    if (exists) {
      newLikes = likedSongs.filter(s => s.id !== song.id);
    } else {
      newLikes = [...likedSongs, song];
    }
    saveLikedSongs(newLikes);
  };

  // Create Playlist and Add Song
  const handleCreatePlaylistWithSong = (e, song) => {
    if (e) e.preventDefault();
    if (!newPlaylistNameFromLike.trim()) return;

    const newPlaylist = {
      id: 'pl_' + Date.now(),
      name: newPlaylistNameFromLike,
      songs: [song]
    };

    const updatedPlaylists = [...playlists, newPlaylist];
    savePlaylists(updatedPlaylists);
    setNewPlaylistNameFromLike('');
    setLikeModalSong(null);
    
    // Open the new playlist view in library
    setSelectedPlaylist(newPlaylist);
    setCurrentView('library');
  };

  // Create Playlist
  const handleCreatePlaylist = (e) => {
    if (e) e.preventDefault();
    if (!newPlaylistName.trim()) return;

    const newPlaylist = {
      id: 'pl_' + Date.now(),
      name: newPlaylistName,
      songs: []
    };

    const updatedPlaylists = [...playlists, newPlaylist];
    savePlaylists(updatedPlaylists);
    setNewPlaylistName('');
    setIsCreatePlaylistOpen(false);
    
    // Open the new playlist view in library
    setSelectedPlaylist(newPlaylist);
    setCurrentView('library');
  };

  // Delete Playlist
  const handleDeletePlaylist = (e, playlistId) => {
    if (e) e.stopPropagation();
    const updatedPlaylists = playlists.filter(p => p.id !== playlistId);
    savePlaylists(updatedPlaylists);
    if (selectedPlaylist && selectedPlaylist.id === playlistId) {
      setSelectedPlaylist(null);
    }
  };

  // Add song to playlist
  const handleAddSongToPlaylist = (song, playlistId) => {
    const updatedPlaylists = playlists.map(p => {
      if (p.id === playlistId) {
        const exists = p.songs.find(s => s.id === song.id);
        if (!exists) {
          return { ...p, songs: [...p.songs, song] };
        }
      }
      return p;
    });
    savePlaylists(updatedPlaylists);
    setShowAddToPlaylistMenu(null);
  };

  // Remove song from playlist
  const handleRemoveSongFromPlaylist = (e, songId, playlistId) => {
    if (e) e.stopPropagation();
    const updatedPlaylists = playlists.map(p => {
      if (p.id === playlistId) {
        return { ...p, songs: p.songs.filter(s => s.id !== songId) };
      }
      return p;
    });
    savePlaylists(updatedPlaylists);

    // Update active playlist in view if needed
    const currentPl = updatedPlaylists.find(p => p.id === playlistId);
    if (currentPl) {
      setSelectedPlaylist(currentPl);
    } else {
      setSelectedPlaylist(null);
    }
  };


  // 2. Authenticate with Spotify API
  useEffect(() => {
    const fetchSpotifyToken = async () => {
      const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
      const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;
      
      if (!clientId || !clientSecret) {
        setSpotifyError('Chaves da API não encontradas no .env. (Client ID ou Secret ausentes)');
        return;
      }

      try {
        const response = await fetch('https://accounts.spotify.com/api/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + btoa(`${clientId}:${clientSecret}`)
          },
          body: new URLSearchParams({ grant_type: 'client_credentials' })
        });
        const data = await response.json();
        if (data.access_token) {
          setSpotifyToken(data.access_token);
          setSpotifyError('');
        } else {
          setSpotifyError('Erro de Autenticação: Verifique se o Client ID e Secret estão corretos.');
        }
      } catch (error) {
        setSpotifyError('Falha ao conectar com o Spotify: ' + error.message);
      }
    };
    
    fetchSpotifyToken();
  }, []);

  // Clear search results when query is empty
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSpotifyResults([]);
      setSpotifyError('');
    }
  }, [searchQuery]);

  // Search YouTube directly using the API key
  const handleSearchYouTube = async () => {
    if (!searchQuery.trim()) return;

    const ytId = getYouTubeId(searchQuery);
    if (ytId) {
      setIsSearching(true);
      try {
        const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(searchQuery)}`);
        const data = await response.json();
        const newTrack = {
          id: 'yt_' + ytId,
          title: data.title || 'Vídeo do YouTube',
          artist: data.author_name || 'YouTube',
          cover: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
          duration: 'Vídeo',
          youtube_url: searchQuery,
          votes: 0,
          votedBy: []
        };
        setSpotifyResults([newTrack]);
        setSpotifyError('');
      } catch (error) {
        setSpotifyResults([{
          id: 'yt_' + ytId,
          title: 'Vídeo do YouTube',
          artist: 'YouTube',
          cover: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
          duration: 'Vídeo',
          youtube_url: searchQuery,
          votes: 0,
          votedBy: []
        }]);
        setSpotifyError('');
      } finally {
        setIsSearching(false);
      }
      return;
    }

    setIsSearching(true);
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY || 'AIzaSyAQgN_pmP4B9-zkJxu6E0AJfdBZY9UJB_c';
    try {
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&key=${apiKey}&maxResults=12`);
      const data = await response.json();
      
      if (data.error) {
        setSpotifyError('Erro na busca do YouTube: ' + (data.error.message || ''));
      } else if (data.items) {
        const formattedTracks = data.items.map(item => ({
          id: 'yt_' + item.id.videoId,
          title: item.snippet.title,
          artist: item.snippet.channelTitle,
          cover: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
          duration: 'Vídeo',
          youtube_url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
          votes: 0,
          votedBy: []
        }));
        setSpotifyResults(formattedTracks);
        setSpotifyError('');
      }
    } catch (error) {
      setSpotifyError('Erro ao buscar no YouTube: ' + error.message);
    } finally {
      setIsSearching(false);
    }
  };

  // Audio Playback effect
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Audio block:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  // Toggle play/pause
  const togglePlay = () => {
    if (!currentSong.preview_url && !currentSong.youtube_url) {
      alert("Prévia não disponível para esta música.");
      return;
    }
    setIsPlaying(!isPlaying);
  };

  // Play specific song
  const playSong = async (song) => {
    setCurrentSong(song);
    
    // Se a música já tiver uma URL do YouTube ou preview do Spotify, apenas toca
    if (song.preview_url || song.youtube_url) {
      setIsPlaying(true);
      return;
    }

    // Caso contrário, busca o vídeo no YouTube automaticamente usando título e artista
    setIsSearching(true);
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY || 'AIzaSyAQgN_pmP4B9-zkJxu6E0AJfdBZY9UJB_c';
    try {
      const query = `${song.title} ${song.artist}`;
      const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&key=${apiKey}&maxResults=1`);
      const data = await response.json();
      
      if (data.items && data.items.length > 0) {
        const videoId = data.items[0].id.videoId;
        const ytUrl = `https://www.youtube.com/watch?v=${videoId}`;
        
        const updatedSong = { ...song, youtube_url: ytUrl };
        
        // Atualiza a música no estado atual e nos locais onde ela está salva
        setCurrentSong(updatedSong);
        
        setSongs(prevSongs => prevSongs.map(s => s.id === song.id ? updatedSong : s));
        saveLikedSongs(likedSongs.map(s => s.id === song.id ? updatedSong : s));
        savePlaylists(playlists.map(pl => ({
          ...pl,
          songs: pl.songs.map(s => s.id === song.id ? updatedSong : s)
        })));
        
        setIsPlaying(true);
      } else {
        alert("Não encontramos esta música no YouTube.");
        setIsPlaying(false);
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao buscar música no YouTube.");
      setIsPlaying(false);
    } finally {
      setIsSearching(false);
    }
  };

  // Voting - Limited to 1 vote per user
  const handleVote = (e, id) => {
    e.stopPropagation(); // Previne que o clique no botão também toque a música
    
    if (!currentUser) return;
    
    setSongs(songs.map(song => {
      if (song.id === id) {
        const hasVoted = song.votedBy?.includes(currentUser.email);
        
        if (hasVoted) {
          // Remove vote se já votou
          return { 
            ...song, 
            votes: song.votes - 1, 
            votedBy: song.votedBy.filter(email => email !== currentUser.email) 
          };
        } else {
          // Adiciona vote se não votou
          return { 
            ...song, 
            votes: song.votes + 1, 
            votedBy: [...(song.votedBy || []), currentUser.email] 
          };
        }
      }
      return song;
    }).sort((a, b) => b.votes - a.votes));
  };

  // Add Spotify song to playlist
  const handleAddToPlaylist = (e, track) => {
    e.stopPropagation(); // Previne que a música toque ao clicar no +
    
    const exists = songs.find(s => s.id === track.id);
    if (!exists) {
      // Adiciona na fila já com 1 voto do usuário
      const newSong = { ...track, votes: 1, votedBy: [currentUser.email] };
      setSongs([...songs, newSong].sort((a, b) => b.votes - a.votes));
    } else {
      // Se já existe, tenta votar
      const hasVoted = exists.votedBy?.includes(currentUser.email);
      if (!hasVoted) {
        handleVote(e, track.id);
      }
    }
    // Muda para a home para ver a lista
    setCurrentView('home');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setAuthError('');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    
    const usersDB = JSON.parse(localStorage.getItem('school_radio_users')) || [];

    if (authMode === 'register') {
      const userExists = usersDB.find(u => u.email === formData.email);
      if (userExists) {
        setAuthError('Este e-mail já está cadastrado!');
        return;
      }
      
      const newUser = { name: formData.name, email: formData.email, password: formData.password };
      usersDB.push(newUser);
      localStorage.setItem('school_radio_users', JSON.stringify(usersDB));
      
      setCurrentUser(newUser);
      localStorage.setItem('school_radio_current_user', JSON.stringify(newUser));
      setIsLoggedIn(true);
      
    } else {
      const user = usersDB.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        setCurrentUser(user);
        localStorage.setItem('school_radio_current_user', JSON.stringify(user));
        setIsLoggedIn(true);
      } else {
        setAuthError('E-mail ou senha incorretos.');
      }
    }
    
    setFormData({ name: '', email: '', password: '' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('school_radio_current_user');
    setAuthMode('login');
    setIsProfileOpen(false);
    setIsPlaying(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="auth-container" style={{ display: 'flex', width: '100%', height: '100vh', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '1rem' }}>
            <ListMusic color="var(--primary-color)" size={40} />
            SchoolRadio
          </div>

          <h2 style={{ textAlign: 'center', color: 'var(--text-primary)', fontSize: '1.5rem' }}>
            {authMode === 'register' ? 'Criar Conta' : 'Bem-vindo de volta'}
          </h2>

          {authError && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#f87171', padding: '0.75rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <AlertCircle size={18} />
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {authMode === 'register' && (
              <div style={{ position: 'relative' }}>
                <User size={20} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Nome do aluno" required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', outline: 'none' }} />
              </div>
            )}
            
            <div style={{ position: 'relative' }}>
              <Mail size={20} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="E-mail escolar" required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', outline: 'none' }} />
            </div>

            <div style={{ position: 'relative' }}>
              <Lock size={20} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
              <input type="password" name="password" value={formData.password} onChange={handleInputChange} placeholder={authMode === 'register' ? 'Crie uma senha' : 'Sua senha'} required style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', outline: 'none' }} />
            </div>

            <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem', padding: '0.875rem' }}>
              {authMode === 'register' ? 'Cadastrar' : 'Entrar'}
            </button>
          </form>

          <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {authMode === 'register' ? (
              <>
                Já é cadastrado?{' '}
                <span onClick={() => { setAuthMode('login'); setAuthError(''); }} style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500' }}>
                  Entrar
                </span>
              </>
            ) : (
              <>
                Novo por aqui?{' '}
                <span onClick={() => { setAuthMode('register'); setAuthError(''); }} style={{ color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500' }}>
                  Criar conta
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const userInitial = currentUser && currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';

  // Define what songs to show on the Search view
  let displaySongs = RECOMMENDED_SONGS;
  if (searchQuery.trim() !== '') {
    displaySongs = spotifyResults; 
  } else if (selectedCategory !== 'Tudo') {
    displaySongs = RECOMMENDED_SONGS.filter(song => song.genre === selectedCategory);
  }

  return (
    <div className="app-container" style={{ display: 'flex', width: '100%', height: '100vh' }}>
      {/* Elemento de áudio invisível para tocar a música */}
      {currentSong?.preview_url && (
        <audio 
          ref={audioRef} 
          src={currentSong.preview_url} 
          onEnded={() => setIsPlaying(false)} 
        />
      )}

      {/* Sidebar */}
      <aside className="sidebar glass-panel" style={{ width: 'var(--sidebar-width)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', borderRight: '1px solid var(--glass-border)', borderRadius: '0', zIndex: 10 }}>
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
          <ListMusic color="var(--primary-color)" size={32} />
          SchoolRadio
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a onClick={() => setCurrentView('home')} className={`nav-link ${currentView === 'home' ? 'active' : ''}`}>
            <Home size={20} /> Home
          </a>
          <a onClick={() => setCurrentView('search')} className={`nav-link ${currentView === 'search' ? 'active' : ''}`}>
            <Search size={20} /> Buscar Músicas
          </a>
          <a onClick={() => { setSelectedPlaylist(null); setCurrentView('library'); }} className={`nav-link ${currentView === 'library' && selectedPlaylist === null ? 'active' : ''}`}>
            <Library size={20} /> Sua Biblioteca
          </a>
          <a onClick={() => setCurrentView('admin')} className={`nav-link ${currentView === 'admin' ? 'active' : ''}`}>
            <Settings size={20} /> Administração
          </a>
        </nav>

        <div className="playlists" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto', maxHeight: '200px' }}>
          <h4 style={{ textTransform: 'uppercase', color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '0.5rem', paddingLeft: '1rem' }}>Playlists</h4>
          
          <a onClick={() => { setSelectedPlaylist('likes'); setCurrentView('library'); }} className={`nav-link ${currentView === 'library' && selectedPlaylist === 'likes' ? 'active' : ''}`}>
            <Heart size={20} /> Músicas Curtidas
          </a>

          {playlists.map(pl => (
            <div key={pl.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '0.5rem' }} className={`nav-link-container`}>
              <a 
                onClick={() => { setSelectedPlaylist(pl); setCurrentView('library'); }} 
                className={`nav-link ${currentView === 'library' && selectedPlaylist?.id === pl.id ? 'active' : ''}`}
                style={{ flex: 1, paddingRight: '0' }}
              >
                <Music size={18} /> {pl.name}
              </a>
              <button 
                onClick={(e) => handleDeletePlaylist(e, pl.id)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'none'; }}
                title="Excluir playlist"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}

          {isCreatePlaylistOpen ? (
            <form onSubmit={handleCreatePlaylist} style={{ display: 'flex', gap: '0.25rem', padding: '0.5rem 1rem' }}>
              <input 
                type="text" 
                placeholder="Nome..." 
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                autoFocus
                style={{ flex: 1, padding: '0.4rem 0.6rem', fontSize: '0.85rem', borderRadius: '6px', border: '1px solid var(--primary-color)', background: 'rgba(0,0,0,0.4)', color: 'var(--text-primary)', outline: 'none' }}
              />
              <button type="submit" className="btn" style={{ padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.8rem' }}>Criar</button>
              <button type="button" onClick={() => setIsCreatePlaylistOpen(false)} className="btn btn-secondary" style={{ padding: '0 0.5rem', borderRadius: '6px', fontSize: '0.8rem' }}>X</button>
            </form>
          ) : (
            <a onClick={() => setIsCreatePlaylistOpen(true)} className="nav-link">
              <PlusCircle size={20} /> Criar Playlist
            </a>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        
        {/* Header */}
        <header style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(to bottom, rgba(30,27,75,0.8), transparent)' }}>
          <h1 style={{ fontSize: '2.5rem', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {currentView === 'home' && 'Músicas do Intervalo'}
            {currentView === 'search' && 'Buscar Músicas'}
            {currentView === 'library' && 'Sua Biblioteca'}
            {currentView === 'admin' && 'Painel de Administração'}
          </h1>
          
          {/* Profile Section */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>
              Olá, {currentUser?.name?.split(' ')[0]}
            </span>
            <div 
              className="user-profile" 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: isProfileOpen ? '0 0 0 4px rgba(59, 130, 246, 0.3)' : 'none' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {userInitial}
            </div>
            
            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="glass-panel animate-fade-in" style={{ position: 'absolute', top: '120%', right: '0', width: '220px', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', zIndex: 50, borderRadius: '12px' }}>
                <a className="nav-link" style={{ padding: '0.75rem', gap: '0.75rem', fontSize: '0.9rem' }}>
                  <UserCircle size={18} /> Editar Perfil
                </a>
                <a className="nav-link" style={{ padding: '0.75rem', gap: '0.75rem', fontSize: '0.9rem' }}>
                  <Settings size={18} /> Configurações
                </a>
                <div style={{ height: '1px', background: 'var(--glass-border)', margin: '0.25rem 0' }}></div>
                <a onClick={handleLogout} className="nav-link" style={{ padding: '0.75rem', gap: '0.75rem', fontSize: '0.9rem', color: '#ef4444' }} onMouseEnter={(e) => {e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.color = '#f87171'}} onMouseLeave={(e) => {e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ef4444'}}>
                  <LogOut size={18} /> Deslogar
                </a>
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Section */}
        <section className="animate-fade-in" style={{ padding: '0 2rem 2rem 2rem', flex: 1, overflowY: 'auto' }}>
          
          {currentView === 'home' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2>Fila de Votação</h2>
                <button className="btn btn-secondary" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }} onClick={() => setCurrentView('search')}>Sugerir Música</button>
              </div>

              <div className="song-list glass-panel" style={{ padding: '1rem' }}>
                {songs.map((song, index) => {
                  const hasVoted = song.votedBy?.includes(currentUser?.email);
                  
                  return (
                    <div 
                      key={song.id} 
                      onClick={() => playSong(song)}
                      className="song-item" 
                      style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '8px', transition: 'background 0.2s', borderBottom: index < songs.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }} 
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} 
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <div style={{ width: '30px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{index + 1}</div>
                      
                      {/* Indicador se está tocando */}
                      <div style={{ position: 'relative', marginRight: '1rem' }}>
                        <img src={song.cover} alt={song.title} style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                        {currentSong.id === song.id && isPlaying && (
                          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                            <Volume2 size={24} color="var(--primary-color)" />
                          </div>
                        )}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '600', color: currentSong.id === song.id ? 'var(--primary-color)' : 'var(--text-primary)' }}>{song.title}</div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{song.artist}</div>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', marginRight: '2rem' }}>{song.duration}</div>

                      {/* Botão de Adicionar à Playlist */}
                      <div style={{ position: 'relative', marginRight: '1rem' }} onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setShowAddToPlaylistMenu(showAddToPlaylistMenu === song.id ? null : song.id)}
                          className="btn btn-secondary"
                          style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          title="Adicionar à Playlist"
                        >
                          <Plus size={18} />
                        </button>
                        
                        {showAddToPlaylistMenu === song.id && (
                          <div className="glass-panel" style={{ position: 'absolute', bottom: '100%', right: 0, width: '200px', padding: '0.5rem', zIndex: 30, display: 'flex', flexDirection: 'column', gap: '0.25rem', marginBottom: '0.5rem' }}>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', padding: '0.25rem 0.5rem', borderBottom: '1px solid var(--glass-border)' }}>Adicionar a:</div>
                            {playlists.length === 0 ? (
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', padding: '0.5rem' }}>Crie uma playlist na barra lateral</div>
                            ) : (
                              playlists.map(pl => (
                                <button
                                  key={pl.id}
                                  onClick={() => handleAddSongToPlaylist(song, pl.id)}
                                  className="nav-link"
                                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', padding: '0.5rem', fontSize: '0.85rem', display: 'block', borderRadius: '4px' }}
                                >
                                  {pl.name}
                                </button>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Botão de Votar */}
                      <button 
                        onClick={(e) => handleVote(e, song.id)} 
                        className={`btn ${hasVoted ? '' : 'btn-secondary'}`} 
                        style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', minWidth: '100px', backgroundColor: hasVoted ? 'rgba(59, 130, 246, 0.2)' : 'transparent', borderColor: hasVoted ? 'var(--primary-color)' : 'var(--glass-border)' }}
                      >
                        <CheckCircle2 size={18} color={hasVoted ? 'var(--primary-color)' : 'var(--text-secondary)'} />
                        <span style={{ color: hasVoted ? 'var(--primary-color)' : 'inherit' }}>{song.votes} {song.votes === 1 ? 'voto' : 'votos'}</span>
                      </button>
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {currentView === 'search' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade-in">
              <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '600px', width: '100%' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  {isSearching ? (
                    <Loader2 size={24} className="animate-spin" color="var(--primary-color)" style={{ position: 'absolute', top: '50%', left: '1.2rem', transform: 'translateY(-50%)' }} />
                  ) : (
                    <Search size={24} color="var(--text-secondary)" style={{ position: 'absolute', top: '50%', left: '1.2rem', transform: 'translateY(-50%)' }} />
                  )}
                  
                  <input 
                    type="text" 
                    className="search-input" 
                    placeholder="Digite o nome da música, artista ou link do YouTube..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearchYouTube();
                      }
                    }}
                    style={{ width: '100%' }}
                  />
                </div>
                <button 
                  onClick={handleSearchYouTube} 
                  className="btn" 
                  style={{ padding: '0 1.5rem', whiteSpace: 'nowrap', borderRadius: '8px' }}
                >
                  Procurar
                </button>
              </div>
              
              {spotifyError && (
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#f87171', padding: '1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertCircle size={20} />
                  <div>
                    <strong>Atenção:</strong> {spotifyError}
                  </div>
                </div>
              )}

              {/* Categorias / Estilos Musicais */}
              {searchQuery.trim() === '' && (
                <div>
                  <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}>
                    {CATEGORIES.map(category => (
                      <button 
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`btn ${selectedCategory === category ? '' : 'btn-secondary'}`}
                        style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', whiteSpace: 'nowrap', borderRadius: '999px' }}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Grid de Músicas */}
              <div>
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {searchQuery.trim() !== '' ? `Resultados do YouTube para "${searchQuery}"` : 'Recomendados para você'}
                </h3>
                
                {displaySongs.length > 0 ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.5rem' }}>
                    {displaySongs.map(song => (
                      <div 
                        key={song.id} 
                        onClick={() => playSong(song)}
                        className="glass-panel" 
                        style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.2s, background 0.2s, border 0.2s', cursor: 'pointer', position: 'relative', border: currentSong.id === song.id ? '1px solid var(--primary-color)' : '1px solid var(--glass-border)' }} 
                        onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}} 
                        onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'var(--glass-bg)'}}
                      >
                        <div style={{ position: 'relative' }}>
                          <img src={song.cover} alt={song.title} style={{ width: '100%', aspectRatio: '1/1', borderRadius: '8px', objectFit: 'cover' }} />
                          {currentSong.id === song.id && isPlaying && (
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
                              <Volume2 size={40} color="var(--primary-color)" />
                            </div>
                          )}
                        </div>

                        <div>
                          <div style={{ fontWeight: '600', color: currentSong.id === song.id ? 'var(--primary-color)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.title}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.artist}</div>
                        </div>

                        {/* Botão Curtir */}
                        <div 
                          onClick={(e) => { e.stopPropagation(); setLikeModalSong(song); }}
                          style={{ position: 'absolute', top: '1rem', left: '1rem', borderRadius: '50%', width: '36px', height: '36px', background: likedSongs.some(s => s.id === song.id) ? 'rgba(59, 130, 246, 0.2)' : 'rgba(0,0,0,0.5)', border: likedSongs.some(s => s.id === song.id) ? '1px solid var(--primary-color)' : '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.9, zIndex: 5, cursor: 'pointer', transition: 'all 0.2s' }}
                          title={likedSongs.some(s => s.id === song.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                        >
                          <Heart size={18} color={likedSongs.some(s => s.id === song.id) ? 'var(--primary-color)' : 'white'} fill={likedSongs.some(s => s.id === song.id) ? 'var(--primary-color)' : 'none'} />
                        </div>
                        
                        {/* Overlay indicativo de adicionar à fila */}
                        <div 
                          className="add-overlay btn" 
                          onClick={(e) => handleAddToPlaylist(e, song)}
                          style={{ position: 'absolute', top: '1rem', right: '1rem', borderRadius: '50%', width: '36px', height: '36px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.9, zIndex: 5 }}
                          title="Adicionar à fila de votação"
                        >
                          <PlusCircle size={20} color="white" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  !isSearching && !spotifyError && (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <Search size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                      <h3>Nenhuma música encontrada</h3>
                      <p>Tente pesquisar por outro nome ou artista no Spotify.</p>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {currentView === 'library' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* BACK BUTTON if inside a detail view */}
              {selectedPlaylist !== null && (
                <button 
                  onClick={() => setSelectedPlaylist(null)} 
                  className="btn btn-secondary" 
                  style={{ alignSelf: 'flex-start', fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                >
                  ← Voltar para Biblioteca
                </button>
              )}

              {/* 1. GENERAL OVERVIEW (selectedPlaylist === null) */}
              {selectedPlaylist === null && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  
                  {/* Grid layout for Liked Songs Card + Quick Playlists */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                    
                    {/* Big Liked Songs Card */}
                    <div 
                      onClick={() => setSelectedPlaylist('likes')}
                      className="glass-panel" 
                      style={{ 
                        background: 'linear-gradient(135deg, #1e1b4b 0%, #3b82f6 100%)', 
                        padding: '2.5rem', 
                        borderRadius: '16px', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'flex-end', 
                        minHeight: '260px', 
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      <Heart size={48} color="white" fill="white" style={{ marginBottom: 'auto' }} />
                      <div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>Músicas Curtidas</h2>
                        <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1rem' }}>
                          {likedSongs.length} {likedSongs.length === 1 ? 'música curtida' : 'músicas curtidas'}
                        </p>
                      </div>
                    </div>

                    {/* Playlist Creation Quick Callout */}
                    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem', textAlign: 'center' }}>
                      <Library size={40} color="var(--primary-color)" />
                      <h3>Crie e Organize sua Coleção</h3>
                      <p style={{ color: 'var(--text-secondary)', maxWidth: '300px', fontSize: '0.9rem' }}>Monte playlists com suas músicas favoritas para ouvir a qualquer momento do intervalo.</p>
                      <button className="btn" onClick={() => setIsCreatePlaylistOpen(true)}>Nova Playlist</button>
                    </div>

                  </div>

                  {/* Playlists section */}
                  <div>
                    <h3 style={{ marginBottom: '1.25rem' }}>Suas Playlists</h3>
                    {playlists.length === 0 ? (
                      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                        <Music size={32} style={{ margin: '0 auto 0.75rem auto', opacity: 0.5 }} />
                        <p>Você ainda não criou nenhuma playlist. Comece criando uma na barra lateral ou acima.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        {playlists.map(pl => (
                          <div 
                            key={pl.id}
                            onClick={() => setSelectedPlaylist(pl)}
                            className="glass-panel"
                            style={{ 
                              padding: '1.5rem', 
                              display: 'flex', 
                              flexDirection: 'column', 
                              gap: '1rem', 
                              cursor: 'pointer', 
                              transition: 'transform 0.2s, background 0.2s',
                              position: 'relative'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'var(--glass-bg)'; }}
                          >
                            <div style={{ width: '60px', height: '60px', borderRadius: '8px', background: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Music size={28} color="white" />
                            </div>
                            <div>
                              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pl.name}</h4>
                              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{pl.songs.length} {pl.songs.length === 1 ? 'música' : 'músicas'}</p>
                            </div>

                            {/* Delete button absolute positioned */}
                            <button
                              onClick={(e) => handleDeletePlaylist(e, pl.id)}
                              style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px', borderRadius: '50%', transition: 'all 0.2s' }}
                              onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'none'; }}
                              title="Excluir playlist"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 2. LIKED SONGS VIEW (selectedPlaylist === 'likes') */}
              {selectedPlaylist === 'likes' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: 'linear-gradient(135deg, #1e1b4b, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }}>
                      <Heart size={36} color="white" fill="white" />
                    </div>
                    <div>
                      <h2 style={{ fontSize: '2rem' }}>Músicas Curtidas</h2>
                      <p style={{ color: 'var(--text-secondary)' }}>{likedSongs.length} {likedSongs.length === 1 ? 'música salva' : 'músicas salvas'}</p>
                    </div>
                  </div>

                  {likedSongs.length === 0 ? (
                    <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <Heart size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                      <h3>Nenhuma música curtida ainda</h3>
                      <p>Navegue pela Home ou pesquise no Spotify para curtir suas faixas favoritas.</p>
                    </div>
                  ) : (
                    <div className="song-list glass-panel" style={{ padding: '1rem' }}>
                      {likedSongs.map((song, index) => (
                        <div 
                          key={song.id} 
                          onClick={() => playSong(song)}
                          className="song-item" 
                          style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '8px', transition: 'background 0.2s', borderBottom: index < likedSongs.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }} 
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} 
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <div style={{ width: '30px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{index + 1}</div>
                          
                          <div style={{ position: 'relative', marginRight: '1rem' }}>
                            <img src={song.cover} alt={song.title} style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                            {currentSong.id === song.id && isPlaying && (
                              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                                <Volume2 size={24} color="var(--primary-color)" />
                              </div>
                            )}
                          </div>

                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: '600', color: currentSong.id === song.id ? 'var(--primary-color)' : 'var(--text-primary)' }}>{song.title}</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{song.artist}</div>
                          </div>
                          <div style={{ color: 'var(--text-secondary)', marginRight: '2rem' }}>{song.duration}</div>
                          
                          {/* Remove button */}
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleLikeSong(song); }} 
                            className="btn btn-secondary" 
                            style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: 'transparent' }}
                            title="Remover das curtidas"
                          >
                            <Heart size={18} color="var(--primary-color)" fill="var(--primary-color)" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. CUSTOM PLAYLIST VIEW (selectedPlaylist is object) */}
              {selectedPlaylist && typeof selectedPlaylist === 'object' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{ width: '80px', height: '80px', borderRadius: '16px', background: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(139,92,246,0.3)' }}>
                        <Music size={36} color="white" />
                      </div>
                      <div>
                        <h2 style={{ fontSize: '2rem' }}>{selectedPlaylist.name}</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>{selectedPlaylist.songs.length} {selectedPlaylist.songs.length === 1 ? 'música' : 'músicas'}</p>
                      </div>
                    </div>

                    <button 
                      onClick={(e) => handleDeletePlaylist(e, selectedPlaylist.id)}
                      className="btn btn-secondary" 
                      style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                    >
                      <Trash2 size={18} /> Excluir Playlist
                    </button>
                  </div>

                  {selectedPlaylist.songs.length === 0 ? (
                    <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <Music size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                      <h3>Essa playlist está vazia</h3>
                      <p>Adicione músicas a ela clicando no botão "+" nas listas de músicas na Home ou Busca.</p>
                    </div>
                  ) : (
                    <div className="song-list glass-panel" style={{ padding: '1rem' }}>
                      {selectedPlaylist.songs.map((song, index) => (
                        <div 
                          key={song.id} 
                          onClick={() => playSong(song)}
                          className="song-item" 
                          style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderRadius: '8px', transition: 'background 0.2s', borderBottom: index < selectedPlaylist.songs.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }} 
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} 
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <div style={{ width: '30px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{index + 1}</div>
                          
                          <div style={{ position: 'relative', marginRight: '1rem' }}>
                            <img src={song.cover} alt={song.title} style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                            {currentSong.id === song.id && isPlaying && (
                              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                                <Volume2 size={24} color="var(--primary-color)" />
                              </div>
                            )}
                          </div>

                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: '600', color: currentSong.id === song.id ? 'var(--primary-color)' : 'var(--text-primary)' }}>{song.title}</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{song.artist}</div>
                          </div>
                          <div style={{ color: 'var(--text-secondary)', marginRight: '2rem' }}>{song.duration}</div>
                          
                          {/* Remove button */}
                          <button 
                            onClick={(e) => handleRemoveSongFromPlaylist(e, song.id, selectedPlaylist.id)} 
                            className="btn btn-secondary" 
                            style={{ padding: '0.5rem', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: 'transparent' }}
                            title="Remover da playlist"
                          >
                            <Trash2 size={18} color="var(--text-secondary)" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

          {currentView === 'admin' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade-in">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Controle Geral da Fila</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={() => {
                      if (window.confirm("Deseja zerar os votos de todas as músicas?")) {
                        setSongs(songs.map(s => ({ ...s, votes: 0, votedBy: [] })));
                      }
                    }} 
                    className="btn btn-secondary"
                    style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}
                  >
                    Zerar Todos os Votos
                  </button>
                  <button 
                    onClick={() => {
                      if (window.confirm("Deseja limpar toda a fila de reprodução?")) {
                        setSongs([]);
                      }
                    }} 
                    className="btn btn-secondary"
                    style={{ borderColor: '#ef4444', color: '#ef4444' }}
                  >
                    Limpar Fila Completa
                  </button>
                </div>
              </div>

              {/* Grid layout */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
                
                {/* Form to add song as Admin */}
                <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <h3>Adicionar Música Direta</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const title = e.target.title.value;
                    const artist = e.target.artist.value;
                    const url = e.target.url.value;
                    if (!title || !artist) return;

                    const ytId = getYouTubeId(url);
                    const cover = ytId 
                      ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
                      : 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?auto=format&fit=crop&w=300&q=80';

                    const newSong = {
                      id: 'admin_' + Date.now(),
                      title,
                      artist,
                      duration: 'Vídeo',
                      cover,
                      youtube_url: url || null,
                      votes: 0,
                      votedBy: []
                    };

                    setSongs([...songs, newSong]);
                    e.target.reset();
                    alert('Música adicionada com sucesso!');
                  }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Título da Música</label>
                      <input name="title" type="text" required placeholder="Ex: Shake It Off" style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.3)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Artista / Banda</label>
                      <input name="artist" type="text" required placeholder="Ex: Taylor Swift" style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.3)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Link do YouTube (Opcional)</label>
                      <input name="url" type="text" placeholder="Ex: https://www.youtube.com/watch?..." style={{ padding: '0.6rem 0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.3)', color: 'var(--text-primary)', outline: 'none' }} />
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem', padding: '0.75rem' }}>
                      Adicionar na Fila
                    </button>
                  </form>
                </div>

                {/* Queue Control List */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3>Músicas na Fila ({songs.length})</h3>
                  {songs.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>
                      Nenhuma música na fila. Adicione acima ou sugira na aba Buscar Músicas.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                      {songs.map((song, index) => (
                        <div key={song.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', borderRadius: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, overflow: 'hidden' }}>
                            <img src={song.cover} alt="cover" style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                            <div style={{ overflow: 'hidden' }}>
                              <div style={{ fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.title}</div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{song.artist} • {song.votes} votos</div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <button 
                              onClick={() => playSong(song)} 
                              className="btn" 
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            >
                              Tocar
                            </button>
                            <button 
                              onClick={() => {
                                setSongs(songs.map(s => s.id === song.id ? { ...s, votes: 0, votedBy: [] } : s));
                              }} 
                              className="btn btn-secondary" 
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            >
                              Zerar Votos
                            </button>
                            
                            <button 
                              disabled={index === 0}
                              onClick={() => {
                                const newQueue = [...songs];
                                const temp = newQueue[index];
                                newQueue[index] = newQueue[index - 1];
                                newQueue[index - 1] = temp;
                                setSongs(newQueue);
                              }} 
                              className="btn btn-secondary" 
                              style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem', opacity: index === 0 ? 0.3 : 1 }}
                              title="Subir na Fila"
                            >
                              ↑
                            </button>

                            <button 
                              disabled={index === songs.length - 1}
                              onClick={() => {
                                const newQueue = [...songs];
                                const temp = newQueue[index];
                                newQueue[index] = newQueue[index + 1];
                                newQueue[index + 1] = temp;
                                setSongs(newQueue);
                              }} 
                              className="btn btn-secondary" 
                              style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem', opacity: index === songs.length - 1 ? 0.3 : 1 }}
                              title="Descer na Fila"
                            >
                              ↓
                            </button>

                            <button 
                              onClick={() => {
                                setSongs(songs.filter(s => s.id !== song.id));
                              }} 
                              className="btn btn-secondary" 
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}
                            >
                              Remover
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

        </section>

        {/* Player Bar */}
        <div className="player-bar glass-panel" style={{ height: '90px', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0', borderTop: '1px solid var(--glass-border)', zIndex: 20 }}>
          
          <div className="now-playing" style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '30%' }}>
            <img src={currentSong.cover} alt="Cover" style={{ width: '56px', height: '56px', borderRadius: '6px', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{currentSong.title}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{currentSong.artist}</div>
            </div>
            {currentSong && (
              <Heart 
                size={20} 
                color={likedSongs.some(s => s.id === currentSong.id) ? 'var(--primary-color)' : 'var(--text-secondary)'} 
                fill={likedSongs.some(s => s.id === currentSong.id) ? 'var(--primary-color)' : 'none'} 
                style={{ marginLeft: '1rem', cursor: 'pointer', transition: 'all 0.2s' }} 
                onClick={() => setLikeModalSong(currentSong)}
              />
            )}
          </div>

          <div className="player-controls" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <SkipBack size={24} color="var(--text-secondary)" style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'} />
              
              <button 
                onClick={togglePlay}
                className="btn"
                style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                {isPlaying ? (
                  <Pause size={20} color="var(--bg-color)" fill="var(--bg-color)" />
                ) : (
                  <Play size={20} color="var(--bg-color)" fill="var(--bg-color)" style={{ marginLeft: '3px' }} />
                )}
              </button>
              
              <SkipForward size={24} color="var(--text-secondary)" style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'} />
            </div>
            <div className="progress-bar" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {/* O preview do Spotify tem sempre 30 segundos */}
              <span>{isPlaying ? "Prévia" : "0:00"}</span>
              <div style={{ flex: 1, height: '4px', backgroundColor: 'var(--glass-border)', borderRadius: '2px', cursor: 'pointer', overflow: 'hidden' }}>
                <div style={{ width: isPlaying ? '100%' : '0%', height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '2px', transition: isPlaying ? 'width 30s linear' : 'none' }}></div>
              </div>
              <span>{currentSong.preview_url ? '0:30' : currentSong.duration}</span>
            </div>
          </div>

          <div className="player-actions" style={{ width: '30%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
            <ListMusic size={20} style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100px' }}>
              <Volume2 size={20} style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'} />
              <div style={{ flex: 1, height: '4px', backgroundColor: 'var(--glass-border)', borderRadius: '2px', cursor: 'pointer' }}>
                <div style={{ width: '60%', height: '100%', backgroundColor: 'var(--text-primary)', borderRadius: '2px' }}></div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Heart Action Modal */}
      {likeModalSong && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '420px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', border: '1px solid var(--primary-color)' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Heart size={20} color="var(--primary-color)" fill="var(--primary-color)" /> Opções da Música
              </h3>
              <button 
                onClick={() => setLikeModalSong(null)} 
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            {/* Song Preview Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '8px' }}>
              <img src={likeModalSong.cover} alt={likeModalSong.title} style={{ width: '50px', height: '50px', borderRadius: '6px', objectFit: 'cover' }} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{likeModalSong.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{likeModalSong.artist}</div>
              </div>
            </div>

            {/* Options list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              
              {/* Option 1: Favorite */}
              <button 
                onClick={() => { toggleLikeSong(likeModalSong); setLikeModalSong(null); }}
                className="btn btn-secondary"
                style={{ justifyContent: 'flex-start', padding: '0.85rem 1.25rem', width: '100%', borderRadius: '10px' }}
              >
                <Heart size={18} color="var(--primary-color)" fill={likedSongs.some(s => s.id === likeModalSong.id) ? "var(--primary-color)" : "none"} />
                {likedSongs.some(s => s.id === likeModalSong.id) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
              </button>

              {/* Option 2: Add to Existing Playlist */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500', marginTop: '0.5rem' }}>Adicionar a uma Playlist:</div>
                {playlists.length === 0 ? (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic', paddingLeft: '0.5rem' }}>Nenhuma playlist criada ainda.</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', maxHeight: '120px', overflowY: 'auto' }}>
                    {playlists.map(pl => {
                      const inPlaylist = pl.songs.some(s => s.id === likeModalSong.id);
                      return (
                        <button
                          key={pl.id}
                          onClick={() => { handleAddSongToPlaylist(likeModalSong, pl.id); setLikeModalSong(null); }}
                          className="nav-link"
                          style={{ padding: '0.5rem 0.75rem', background: 'none', border: 'none', textAlign: 'left', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Music size={16} /> {pl.name}
                          </span>
                          {inPlaylist && <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)' }}>(Já adicionada)</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Option 3: Create New Playlist with Song */}
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500', marginBottom: '0.5rem' }}>Criar Nova Playlist com esta Música:</div>
                <form onSubmit={(e) => handleCreatePlaylistWithSong(e, likeModalSong)} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input 
                    type="text" 
                    placeholder="Nome da nova playlist..." 
                    value={newPlaylistNameFromLike}
                    onChange={(e) => setNewPlaylistNameFromLike(e.target.value)}
                    style={{ flex: 1, padding: '0.6rem 0.8rem', fontSize: '0.85rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.3)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                  <button type="submit" className="btn" style={{ padding: '0.6rem 1rem', borderRadius: '8px', fontSize: '0.85rem' }}>Criar</button>
                </form>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* YouTube Mini Player */}
      {currentSong?.youtube_url && isPlaying && (
        <div className="glass-panel animate-fade-in" style={{
          position: 'fixed',
          bottom: '105px',
          right: '20px',
          width: '320px',
          height: '180px',
          borderRadius: '12px',
          overflow: 'hidden',
          zIndex: 100,
          border: '1px solid var(--primary-color)',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
        }}>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${getYouTubeId(currentSong.youtube_url)}?autoplay=1&enablejsapi=1&controls=1`}
            title={currentSong.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav glass-panel">
        <a onClick={() => setCurrentView('home')} className={`mobile-nav-link ${currentView === 'home' ? 'active' : ''}`}>
          <Home size={20} />
          <span>Home</span>
        </a>
        <a onClick={() => setCurrentView('search')} className={`mobile-nav-link ${currentView === 'search' ? 'active' : ''}`}>
          <Search size={20} />
          <span>Buscar</span>
        </a>
        <a onClick={() => { setSelectedPlaylist(null); setCurrentView('library'); }} className={`mobile-nav-link ${currentView === 'library' ? 'active' : ''}`}>
          <Library size={20} />
          <span>Biblioteca</span>
        </a>
        <a onClick={() => setCurrentView('admin')} className={`mobile-nav-link ${currentView === 'admin' ? 'active' : ''}`}>
          <Settings size={20} />
          <span>Admin</span>
        </a>
      </nav>
    </div>
  );
}

export default App;
