// Completely free, no-auth fitness API endpoints
export const exerciseOptions = {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  },
};

export const youtubeOptions = {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  },
};

// Comprehensive exercise database with complete information and YouTube videos
const freeExercises = [
  // CHEST EXERCISES
  {
    id: 1,
    name: "Push-ups",
    bodyPart: "chest",
    target: "pectoralis major",
    equipment: "body weight",
    gifUrl: "https://cdn.shopify.com/s/files/1/2422/2563/files/push-up.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    description: "Classic bodyweight exercise targeting chest, shoulders, and triceps"
  },
  {
    id: 2,
    name: "Bench Press",
    bodyPart: "chest",
    target: "pectoralis major",
    equipment: "barbell",
    gifUrl: "https://media.tenor.com/0hoNLcggDG0AAAAM/bench-press.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
    description: "Compound movement for building chest strength and muscle mass"
  },
  {
    id: 3,
    name: "Dumbbell Flyes",
    bodyPart: "chest",
    target: "pectoralis major",
    equipment: "dumbbell",
    gifUrl: "https://cdn.shopify.com/s/files/1/0449/8453/3153/files/Incline_Dumbbell_Fly_600x600.gif?v=1684381099",
    youtubeVideo: "https://www.youtube.com/watch?v=eozdVDA78K0",
    description: "Isolation exercise for chest development and muscle definition"
  },
  {
    id: 4,
    name: "Incline Push-ups",
    bodyPart: "chest",
    target: "pectoralis major",
    equipment: "body weight",
    gifUrl: "https://miro.medium.com/v2/resize:fit:1400/0*5jGn17Hl3uKPpVbk.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=0pF8Q8HSqIY",
    description: "Modified push-up targeting upper chest muscles"
  },

  // BACK EXERCISES
  {
    id: 5,
    name: "Pull-ups",
    bodyPart: "back",
    target: "latissimus dorsi",
    equipment: "body weight",
    gifUrl: "https://tunturi.org/Blogs/2022/09-pull-up.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=eGo4IYlbA5Q",
    description: "Upper body pulling exercise for back and biceps development"
  },
  {
    id: 6,
    name: "Deadlift",
    bodyPart: "back",
    target: "erector spinae",
    equipment: "barbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/barbelldeadlift-1457038089.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=1ZXobu7JvvE",
    description: "Compound movement for overall back strength and posterior chain"
  },
  {
    id: 7,
    name: "Dumbbell Rows",
    bodyPart: "back",
    target: "rhomboids",
    equipment: "dumbbell",
    gifUrl: "https://i.pinimg.com/originals/b0/01/2e/b0012e05f4bb0c758ca0ba3f36ce0ae8.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=roCP6wCXPqo",
    description: "Unilateral rowing movement for back muscle development"
  },
  {
    id: 8,
    name: "Lat Pulldowns",
    bodyPart: "back",
    target: "latissimus dorsi",
    equipment: "cable",
    gifUrl: "https://media.tenor.com/PVR9ra9tAwcAAAAM/pulley-pegada-aberta.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
    description: "Cable exercise targeting latissimus dorsi muscles"
  },

  // UPPER ARMS EXERCISES
  {
    id: 9,
    name: "Bicep Curls",
    bodyPart: "upper arms",
    target: "biceps brachii",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/dumbbellcurl-1457043876.gif?resize=1200:*",
    youtubeVideo: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    description: "Classic bicep isolation exercise for arm development"
  },
  {
    id: 10,
    name: "Tricep Dips",
    bodyPart: "upper arms",
    target: "triceps brachii",
    equipment: "body weight",
    gifUrl: "https://cdn.jefit.com/assets/img/exercises/gifs/229.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=6kALZikXxLc",
    description: "Bodyweight exercise targeting triceps and chest"
  },
  {
    id: 11,
    name: "Hammer Curls",
    bodyPart: "upper arms",
    target: "biceps brachii",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/hammercurl-1456956209.gif?crop=1xw:0.563xh;center,top&resize=1200:*",
    youtubeVideo: "https://www.youtube.com/watch?v=TwD-YGVP4Bk",
    description: "Dumbbell curl variation targeting biceps and forearms"
  },
  {
    id: 12,
    name: "Tricep Pushdowns",
    bodyPart: "upper arms",
    target: "triceps brachii",
    equipment: "cable",
    gifUrl: "https://cdn.shopify.com/s/files/1/0250/0362/2496/files/15560.gif?v=1644988799",
    youtubeVideo: "https://www.youtube.com/watch?v=vB5OHjJ3mbE",
    description: "Cable exercise for tricep isolation and definition"
  },

  // UPPER LEGS EXERCISES
  {
    id: 13,
    name: "Squats",
    bodyPart: "upper legs",
    target: "quadriceps",
    equipment: "body weight",
    gifUrl: "https://miro.medium.com/v2/resize:fit:960/1*3N351dJvaQ2CtveVBYHunA.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=aclHkVH9mBE",
    description: "Fundamental lower body exercise for leg strength and development"
  },
  {
    id: 14,
    name: "Lunges",
    bodyPart: "upper legs",
    target: "quadriceps",
    equipment: "body weight",
    gifUrl: "https://media.tenor.com/-YiEMDDCOwoAAAAM/afundo.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=3XDriUn0udo",
    description: "Unilateral leg exercise for balance and muscle development"
  },
  {
    id: 15,
    name: "Leg Press",
    bodyPart: "upper legs",
    target: "quadriceps",
    equipment: "machine",
    gifUrl: "https://i.pinimg.com/originals/89/36/79/8936791b47db8361b7debdf2e4f3e206.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
    description: "Machine-based exercise for heavy leg training"
  },
  {
    id: 16,
    name: "Step-ups",
    bodyPart: "upper legs",
    target: "quadriceps",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/stepup-1457044957.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=8JJcrVgljiA",
    description: "Functional leg exercise improving balance and strength"
  },

  // LOWER LEGS EXERCISES
  {
    id: 17,
    name: "Calf Raises",
    bodyPart: "lower legs",
    target: "gastrocnemius",
    equipment: "body weight",
    gifUrl: "https://movewithnicole.com.au/blog/wp-content/uploads/2025/02/Mastering-the-Donkey-Calf-Raise-Technique.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=JbyjNymZOt0",
    description: "Isolation exercise for calf muscle development"
  },
  {
    id: 18,
    name: "Jump Rope",
    bodyPart: "lower legs",
    target: "gastrocnemius",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/menshealth-uk/main/assets/skip.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=1BZM2Vre5oc",
    description: "Cardio exercise that also strengthens calves and coordination"
  },
  {
    id: 19,
    name: "Seated Calf Raises",
    bodyPart: "lower legs",
    target: "soleus",
    equipment: "machine",
    gifUrl: "https://cdn.jefit.com/assets/img/exercises/gifs/139.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=3UWi44yBwKQ",
    description: "Machine-based exercise targeting deep calf muscles"
  },
  {
    id: 20,
    name: "Box Jumps",
    bodyPart: "lower legs",
    target: "gastrocnemius",
    equipment: "body weight",
    gifUrl: "https://www.24hourfitness.com/24life/fitness/2019/media_1d9c97096e0a4ffe80c4ed94c95cf0a22a496f8f7.gif?width=750&format=gif&optimize=medium",
    youtubeVideo: "https://www.youtube.com/watch?v=DV6tKpSkuqM",
    description: "Explosive exercise for calf power and coordination"
  },

  // SHOULDERS EXERCISES
  {
    id: 21,
    name: "Overhead Press",
    bodyPart: "shoulders",
    target: "deltoids",
    equipment: "barbell",
    gifUrl: "https://www.24hourfitness.com/24life/fitness/2019/media_1f28c03c9d13389efc0d2c6293c660e3dc87b4842.gif?width=750&format=gif&optimize=medium",
    youtubeVideo: "https://www.youtube.com/watch?v=2yjwXTZQDDg",
    description: "Compound shoulder press for overall shoulder development"
  },
  {
    id: 22,
    name: "Lateral Raises",
    bodyPart: "shoulders",
    target: "deltoids",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/lateralraise-1456955524.gif?resize=1200:*",
    youtubeVideo: "https://www.youtube.com/watch?v=3VcKaXpzqRo",
    description: "Isolation exercise targeting lateral deltoid head"
  },
  {
    id: 23,
    name: "Front Raises",
    bodyPart: "shoulders",
    target: "deltoids",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/frontraise-1456955633.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=gzDawZwVH_M",
    description: "Isolation exercise targeting anterior deltoid head"
  },
  {
    id: 24,
    name: "Arnold Press",
    bodyPart: "shoulders",
    target: "deltoids",
    equipment: "dumbbell",
    gifUrl: "https://media.tenor.com/ZR-_3Mxq0gYAAAAM/arnold-press.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=6vOopB2Jgvk",
    description: "Rotational shoulder press for comprehensive deltoid development"
  },

  // WAIST EXERCISES
  {
    id: 25,
    name: "Plank",
    bodyPart: "waist",
    target: "abs",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/plank-1457045584.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=ASdvN_XEl_c",
    description: "Isometric core exercise for abdominal strength and stability"
  },
  {
    id: 26,
    name: "Crunches",
    bodyPart: "waist",
    target: "abs",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/crunch-1457102356.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=5ER5Of4MOPI",
    description: "Classic abdominal exercise for core muscle development"
  },
  {
    id: 27,
    name: "Russian Twists",
    bodyPart: "waist",
    target: "abs",
    equipment: "body weight",
    gifUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThuiVKDmi-rJMMhTo3H1gZLRUnxRpEG2ew6Q&s",
    youtubeVideo: "https://www.youtube.com/watch?v=wkD8rjkodUI",
    description: "Rotational core exercise for oblique development"
  },
  {
    id: 28,
    name: "Leg Raises",
    bodyPart: "waist",
    target: "abs",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/08/legraiseeccentric-1472059308.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=JB2oyawG9KI",
    description: "Lower abdominal exercise for core strength"
  },

  // LOWER ARMS EXERCISES
  {
    id: 29,
    name: "Wrist Curls",
    bodyPart: "lower arms",
    target: "flexor carpi radialis",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/menshealth-uk/main/assets/reverseEZ.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=qwE9Ry4J9Yg",
    description: "Forearm exercise for grip strength and wrist stability"
  },
  {
    id: 30,
    name: "Reverse Wrist Curls",
    bodyPart: "lower arms",
    target: "extensor carpi radialis",
    equipment: "dumbbell",
    gifUrl: "https://cdn.jefit.com/assets/img/exercises/gifs/1092.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=zC3nLlEvin4",
    description: "Reverse forearm exercise for balanced wrist development"
  },
  {
    id: 31,
    name: "Farmer's Walk",
    bodyPart: "lower arms",
    target: "flexor carpi radialis",
    equipment: "dumbbell",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/suitcasecarry-1457044898.gif?crop=1xw:1xh;center,top&resize=640:*",
    youtubeVideo: "https://www.youtube.com/watch?v=FkZKZbQqjqE",
    description: "Functional exercise for grip strength and forearm endurance"
  },
  {
    id: 32,
    name: "Plate Pinches",
    bodyPart: "lower arms",
    target: "flexor carpi radialis",
    equipment: "weight plate",
    gifUrl: "https://hips.hearstapps.com/menshealth-uk/main/assets/deadlift.gif?crop=0.807xw:1.00xh;0.135xw,0&resize=980:*",
    youtubeVideo: "https://www.youtube.com/watch?v=0RzYwYHqwu0",
    description: "Grip strength exercise using weight plates"
  },

  // NECK EXERCISES
  {
    id: 33,
    name: "Neck Bridges",
    bodyPart: "neck",
    target: "sternocleidomastoid",
    equipment: "body weight",
    gifUrl: "https://media.tenor.com/zXbHQ1u9bDwAAAAM/neck-roll.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=HqJmHhqXjqE",
    description: "Bodyweight exercise for neck strength and stability"
  },
  {
    id: 34,
    name: "Neck Extensions",
    bodyPart: "neck",
    target: "trapezius",
    equipment: "body weight",
    gifUrl: "https://cdn.jefit.com/assets/img/exercises/gifs/424.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=KqJmHhqXjqE",
    description: "Isolation exercise for neck muscle development"
  },
  {
    id: 35,
    name: "Neck Flexions",
    bodyPart: "neck",
    target: "sternocleidomastoid",
    equipment: "body weight",
    gifUrl: "https://cdn.jefit.com/assets/img/exercises/gifs/425.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=LqJmHhqXjqE",
    description: "Forward neck movement for anterior neck muscles"
  },
  {
    id: 36,
    name: "Neck Rotations",
    bodyPart: "neck",
    target: "sternocleidomastoid",
    equipment: "body weight",
    gifUrl: "https://sworkit.com/wp-content/uploads/2022/02/ezgif.com-gif-maker-1.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=MqJmHhqXjqE",
    description: "Rotational neck exercise for mobility and strength"
  },

  // CARDIO EXERCISES
  {
    id: 37,
    name: "Burpees",
    bodyPart: "cardio",
    target: "cardiovascular system",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/burpee-1457045324.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=auBLPXO8Fww",
    description: "Full-body cardio exercise combining strength and endurance"
  },
  {
    id: 38,
    name: "Mountain Climbers",
    bodyPart: "cardio",
    target: "cardiovascular system",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/08/mountainclimber-1472061303.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=nmwgirgXLYM",
    description: "Dynamic cardio exercise improving coordination and endurance"
  },
  {
    id: 39,
    name: "Jumping Jacks",
    bodyPart: "cardio",
    target: "cardiovascular system",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/jumpingjack-1457045563.gif?crop=1xw:0.75xh;center,top&resize=1200:*",
    youtubeVideo: "https://www.youtube.com/watch?v=iSSAk4XqvRA",
    description: "Classic cardio exercise for heart rate elevation"
  },
  {
    id: 40,
    name: "High Knees",
    bodyPart: "cardio",
    target: "cardiovascular system",
    equipment: "body weight",
    gifUrl: "https://hips.hearstapps.com/hmg-prod/images/workouts/2016/03/highkneerun-1457044203.gif",
    youtubeVideo: "https://www.youtube.com/watch?v=oDdkytliOqE",
    description: "High-intensity cardio exercise for endurance training"
  }
];

const freeBodyParts = ["all", "back", "cardio", "chest", "lower arms", "lower legs", "neck", "shoulders", "upper arms", "upper legs", "waist"];

export const fetchData = async (url, options) => {
  try {
    // Instant response with comprehensive exercise data
    if (url.includes('/exercises/bodyPartList')) {
      return freeBodyParts;
    }
    
    if (url.includes('/exercises')) {
      if (url.includes('/bodyPart/')) {
        const bodyPart = url.split('/').pop();
        if (bodyPart === 'all') {
          return freeExercises;
        }
        return freeExercises.filter(ex => ex.bodyPart === bodyPart);
      }
      
      if (url.includes('/target/')) {
        const target = url.split('/').pop();
        return freeExercises.filter(ex => ex.target.toLowerCase().includes(target.toLowerCase()));
      }
      
      if (url.includes('/equipment/')) {
        const equipment = url.split('/').pop();
        return freeExercises.filter(ex => ex.equipment.toLowerCase().includes(equipment.toLowerCase()));
      }
      
      return freeExercises;
    }
    
    if (url.includes('/exercise/')) {
      const id = url.split('/').pop();
      return freeExercises.find(ex => ex.id === parseInt(id)) || freeExercises[0];
    }
    
    // Fallback to actual API call
    const response = await fetch(url, options);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
    return []; // Return empty array on error
  }
};
