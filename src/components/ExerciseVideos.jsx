import React from 'react';
import { Box, Stack, Typography } from '@mui/material';

const ExerciseVideos = ({ exerciseVideos, name }) => {
  if (!exerciseVideos.length) return null;

  return (
    <Box sx={{ marginTop: { lg: '203px', xs: '20px' } }} p="20px">
      <Typography sx={{ fontSize: { lg: '44px', xs: '25px' } }} fontWeight={700} color="#000" mb="33px">
        Watch <span style={{ color: '#FF2625', textTransform: 'capitalize' }}>{name}</span> exercise videos
      </Typography>
      <Stack sx={{ flexDirection: { lg: 'row' }, gap: '2rem' }} justifyContent="flex-start" flexWrap="wrap" alignItems="center">
        {exerciseVideos?.slice(0, 3)?.map((item, index) => (
          <a
            key={index}
            className="exercise-video"
            href={item.video?.videoId ? `https://www.youtube.com/watch?v=${item.video.videoId}` : item.video?.youtubeVideo || '#'}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <Box sx={{ 
              borderTop: '4px solid #FF2625',
              width: { lg: '400px', xs: '100%' },
              height: { lg: '225px', xs: '200px' },
              cursor: 'pointer',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'scale(1.02)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }
            }}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h6" color="#FF2625" mb={1}>
                  ▶️ Watch Video
                </Typography>
                <Typography variant="body2" color="#666">
                  {item.video?.title || 'Exercise Tutorial'}
                </Typography>
                <Typography variant="caption" color="#999">
                  Click to open YouTube
                </Typography>
              </Box>
            </Box>
          </a>
        ))}
      </Stack>
    </Box>
  );
};

export default ExerciseVideos;


