import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box } from '@mui/material';

import { exerciseOptions, fetchData, youtubeOptions } from '../utils/fetchData';
import Detail from '../components/Detail';
import ExerciseVideos from '../components/ExerciseVideos';
import SimilarExercises from '../components/SimilarExercises';

const ExerciseDetail = () => {
  const [exerciseDetail, setExerciseDetail] = useState({});
  const [exerciseVideos, setExerciseVideos] = useState([]);
  const [targetMuscleExercises, setTargetMuscleExercises] = useState([]);
  const [equipmentExercises, setEquipmentExercises] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const fetchExercisesData = async () => {
      try {
        // Get exercise detail from enhanced data
        const exerciseDetailData = await fetchData(`/exercise/${id}`, exerciseOptions);
        setExerciseDetail(exerciseDetailData);

        // Set YouTube videos from the exercise data
        if (exerciseDetailData.youtubeVideo) {
          setExerciseVideos([{
            video: {
              videoId: exerciseDetailData.youtubeVideo.split('v=')[1],
              title: exerciseDetailData.name,
              channelName: 'Fitness Channel'
            }
          }]);
        } else {
          setExerciseVideos([]);
        }

        // Get related exercises from enhanced data
        if (exerciseDetailData.target) {
          const targetMuscleExercisesData = await fetchData(`/exercises/target/${exerciseDetailData.target}`, exerciseOptions);
          setTargetMuscleExercises(targetMuscleExercisesData);
        }

        if (exerciseDetailData.equipment) {
          const equimentExercisesData = await fetchData(`/exercises/equipment/${exerciseDetailData.equipment}`, exerciseOptions);
          setEquipmentExercises(equimentExercisesData);
        }
      } catch (error) {
        console.error('Error fetching exercise data:', error);
      }
    };

    fetchExercisesData();
  }, [id]);

  if (!exerciseDetail) return <div>No Data</div>;

  return (
    <Box sx={{ mt: { lg: '96px', xs: '60px' } }}>
      <Detail exerciseDetail={exerciseDetail} />
      <ExerciseVideos exerciseVideos={exerciseVideos} name={exerciseDetail.name} />
      <SimilarExercises targetMuscleExercises={targetMuscleExercises} equipmentExercises={equipmentExercises} />
    </Box>
  );
};

export default ExerciseDetail;


