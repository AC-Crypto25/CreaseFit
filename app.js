const exercises = [
['push','Push-ups',['Chest','Shoulders','Triceps','Core'],'5 controlled reps','Body weight',['Place hands a little wider than shoulders on a sturdy counter or the floor.','Straighten your body from head to heels; use a wall or counter if floor push-ups are too hard.','Bend elbows diagonally backward and slowly lower your chest.','Push the surface away until your arms straighten.'],'Spread pressure across palms and fingers. Keep hips level; use a wall version if your toes hurt.'],
['press','Dumbbell floor press',['Chest','Triceps'],'10 reps','Two dumbbells',['Lie on your back, knees bent and feet flat.','Hold one dumbbell in each hand. Rest upper arms on the floor, elbows bent.','Push both dumbbells straight upward with wrists straight.','Lower slowly until upper arms gently touch the floor.'],'Keep your hands above your elbows and your back comfortable.'],
['shoulder','Shoulder press',['Shoulders','Triceps'],'10 reps','Two dumbbells',['Sit upright on a sturdy chair.','Bring a dumbbell to each shoulder with palms forward.','Press up smoothly, without arching your back.','Slowly return to shoulder height.'],'Keep feet flat, wrists straight and shoulders comfortable.'],
['kick','Triceps kickbacks',['Triceps'],'10 reps','Two dumbbells',['Bend knees slightly and push hips backward.','Keep upper arms close to your sides with elbows bent.','Straighten elbows to move weights behind you.','Bend elbows slowly, keeping upper arms still.'],'Keep a neutral back. Try without weights first; avoid unstable bed dips.'],
['row','Bent-over dumbbell rows',['Upper back','Middle back','Biceps'],'10–12 reps','Two dumbbells',['Stand with feet hip-width apart and knees soft.','Push hips backward until torso tilts forward, letting weights hang.','Pull elbows toward hips.','Gently squeeze shoulder blades, then lower weights slowly.'],'Spread weight across your feet and keep a neutral back.'],
['fly','Reverse fly',['Upper back','Middle back','Shoulders'],'8 reps','Body weight or dumbbells',['Bend knees slightly and hinge forward at hips.','Let arms hang with elbows softly bent.','Raise arms out to the sides, stopping around shoulder height.','Lower the arms slowly.'],'Use no weights if 5 lb is hard to control. Avoid shrugging.'],
['rdl','Romanian deadlift',['Lower back','Glutes','Hamstrings'],'10 reps','Two dumbbells',['Stand with weights in front of thighs and knees slightly bent.','Push hips backward, keeping weights close to legs.','Stop at a gentle stretch behind thighs, before your back rounds.','Move hips forward to stand tall.'],'Keep your whole foot grounded. Move from hips, not your spine.'],
['bird','Bird dogs',['Lower back','Core','Glutes'],'8 reps per side','Body weight',['Get on hands and knees, hands below shoulders.','Extend right arm forward and left leg backward.','Keep hips facing floor and hold briefly.','Return and switch sides.'],'Press your supporting palm into the floor; avoid twisting or arching.'],
['crunch','Crunches',['Core'],'10 reps','Body weight',['Lie on back, knees bent and feet flat.','Cross arms over chest.','Tighten stomach and lift head and shoulders slightly.','Lower slowly.'],'Keep neck relaxed. Do not pull your head or add weights.'],
['plank','Forearm plank',['Core','Shoulders','Lower back'],'20–30 seconds','Body weight',['Place elbows under shoulders on the floor.','Lift hips until body is straight; use knees if easier.','Gently tighten stomach and glutes while breathing.','Lower when you cannot keep the position comfortably.'],'Press through forearms. Use knees if your toes hurt.'],
['sideplank','Side plank',['Core','Hips'],'15–20 seconds per side','Body weight',['Lie on your side with knees bent.','Put your lower elbow below shoulder.','Lift hips until shoulder, hip and knees line up.','Breathe normally, lower and switch sides.'],'Press your forearm and lower knee into the floor.'],
['deadbug','Dead bugs',['Core','Lower back'],'8 reps per side','Body weight',['Lie on back with arms toward ceiling.','Lift knees over hips, bent at 90 degrees.','Slowly reach one arm backward and opposite leg forward.','Return and switch sides.'],'Keep lower back gently supported against the floor.'],
['squat','Goblet squats',['Quads','Glutes','Hips','Core'],'10–12 reps','One dumbbell',['Hold one weight close to chest, feet shoulder-width apart.','Bend hips and knees like sitting in a chair.','Lower only as far as comfortable, keeping chest facing forward.','Stand up by pushing through both feet.'],'Keep heel, base of big toe and base of little toe grounded; do not force toe loading if painful.','Skip if foot pain persists.'],
['lunge','Reverse lunges',['Quads','Glutes','Hips'],'8 reps per leg','Body weight',['Stand tall near stable support.','Step one foot backward and bend both knees comfortably.','Keep front knee aligned with front foot and chest upright.','Push through front foot to stand and repeat on the other side.'],'Keep front heel down. Rear toes may be loaded.','Avoid if toe or Achilles pain is present.'],
['bridge','Glute bridges',['Glutes','Hamstrings','Hips'],'12 reps','Body weight',['Lie on back with knees bent and feet flat.','Squeeze glutes and press feet into floor.','Lift hips until shoulders, hips and knees form a line.','Pause and lower slowly.'],'Press through heels and keep ribs relaxed; do not arch back.'],
['knee','Standing knee raises',['Hip flexors','Hips'],'10 reps per leg','Body weight',['Stand beside a wall for balance.','Slowly lift one knee toward waist height.','Keep torso upright and pause briefly.','Lower slowly and switch legs.'],'Stay balanced over your standing foot; do not lean back.'],
['9090','90/90 hip rotations',['Hips','Mobility'],'8 reps per side','Body weight',['Sit on floor, knees bent and feet apart.','Place hands behind you for support.','Gently let knees move left.','Return through center and move knees right.'],'Only rotate within a comfortable range. Never force knees down.'],
['clam','Clamshells',['Hips','Glutes'],'12 reps per side','Body weight',['Lie on your side with knees bent and feet together.','Lift upper knee without separating feet.','Keep hips stacked rather than rolling backward.','Lower slowly and switch sides.'],'Feel the movement around the outer hip.'],
['stretch','Hip flexor stretch',['Hip flexors','Hips','Mobility'],'20 seconds per side','Body weight',['Kneel on one knee with other foot in front, using padding if needed.','Keep torso upright and gently tuck your pelvis.','Squeeze buttock on kneeling side and move hips slightly forward.','Hold a gentle stretch, then switch sides.'],'Do not force the stretch or arch your back.'],
['curl','Hammer curls',['Biceps','Forearms'],'10–12 reps','Two dumbbells',['Hold weights beside body, palms facing each other.','Keep elbows next to ribs.','Bend elbows to raise dumbbells.','Lower slowly.'],'Keep wrists straight. Do not swing or lean backward.'],
['wrist','Wrist curls',['Wrists','Forearms'],'10 reps','Body weight or one dumbbell',['Sit and rest forearm on thigh.','Extend hand slightly past knee, palm up.','Start with no weight and bend wrist upward slowly.','Lower and switch hands; add light weight only when controlled.'],'Keep forearm supported; never force wrist movement.'],
['farmer','Farmer holds',['Grip','Forearms','Shoulders','Core'],'20–30 seconds','Two dumbbells',['Hold a weight in each hand beside body.','Stand upright with shoulders relaxed.','Grip securely and breathe normally.','Set weights down carefully before grip tires.'],'Stand evenly on both feet; do not shrug or lean.'],
['calf','Calf raises',['Calves','Achilles tendon','Ankles'],'10 reps','Body weight',['Stand beside a wall for balance, feet flat.','Slowly raise both heels.','Pause with weight across balls of feet, not toe tips.','Lower slowly to flat ground.'],'Use wall support; never add weight initially.','Only when foot is pain-free and medically cleared for loading if pain has recurred.'],
['tib','Tibialis raises',['Ankles','Calves'],'10 reps','Body weight',['Lean back against a wall, feet slightly forward.','Keep heels planted.','Slowly lift front of feet toward shins.','Lower smoothly.'],'Keep pressure through heels and stay in a comfortable range.','Skip if it causes foot pain.'],
['toe','Toe yoga',['Toes','Feet'],'8 gentle reps','Body weight',['Sit with bare feet flat and relaxed.','Gently lift big toe while other toes stay down.','Lower it and try lifting the other toes.','Relax between movements.'],'Use gentle movement only; do not resist or force the toes.','If toe pain is ongoing or recurring, get evaluated before adding foot exercises.']
];
exercises.push(
['wallpush','Wall push-ups',['Chest','Shoulders','Triceps'],'8–12 reps','Wall',['Stand facing a wall, about an arm’s length away.','Place palms at chest height, slightly wider than shoulders.','Bend elbows to bring chest toward wall, body straight.','Push wall away to return.'],'Keep both feet grounded and palms flat.'],
['inclinepush','Incline push-ups',['Chest','Shoulders','Triceps','Core'],'5–10 reps','Sturdy countertop',['Place hands on a fixed countertop, slightly wider than shoulders.','Step back until your body is straight.','Bend elbows slowly and bring chest toward the counter.','Press upward to return.'],'Use a fixed, non-slip surface. Keep hips in line with shoulders.'],
['kneepush','Knee push-ups',['Chest','Shoulders','Triceps'],'5–10 reps','Body weight',['Kneel on a mat with hands slightly wider than shoulders.','Move hips forward until shoulders, hips and knees line up.','Bend elbows diagonally back and lower chest.','Push through palms to straighten arms.'],'Keep stomach gently braced, not hips bent.'],
['squeeze','Dumbbell squeeze press',['Chest','Triceps'],'8–12 reps','Two dumbbells',['Lie on your back with knees bent and feet grounded.','Hold dumbbells side by side above chest with palms facing each other.','Gently press weights together while lowering elbows toward floor.','Press weights up slowly while keeping them close.'],'Keep weights secure, wrists straight and elbows comfortable.'],
['onepress','Single-arm floor press',['Chest','Triceps','Core'],'8 reps per side','One dumbbell',['Lie on back with knees bent and feet flat.','Hold a dumbbell over one side of chest, elbow bent on floor.','Press it directly above shoulder without turning your body.','Lower slowly and switch arms.'],'Keep shoulders and hips level; use a spotter if needed.'],
['closepress','Close-grip floor press',['Chest','Triceps'],'8–10 reps','Two dumbbells',['Lie down with bent knees and weights beside chest.','Hold palms facing each other, elbows near ribs.','Press both weights up smoothly.','Lower until upper arms gently reach the floor.'],'Keep elbows close but not pinned; do not force wrists inward.'],
['curlbasic','Alternating biceps curls',['Biceps','Forearms'],'8–12 reps per arm','Two dumbbells',['Stand tall, arms resting by sides, palms facing forward.','Bend one elbow to raise the weight toward your shoulder.','Lower that hand slowly.','Repeat on the other side.'],'Keep elbows beside ribs and avoid swinging.'],
['concurl','Seated concentration curls',['Biceps'],'8–10 reps per arm','One dumbbell',['Sit on a sturdy chair with feet apart.','Lean slightly forward and rest upper arm against inner thigh.','Turn palm upward and curl weight toward shoulder.','Lower slowly and switch arms.'],'Keep upper arm still; wrist stays straight.'],
['crosscurl','Cross-body hammer curls',['Biceps','Forearms'],'8–10 reps per arm','Two dumbbells',['Stand with palms facing thighs.','Bend right elbow to raise weight toward left shoulder.','Lower slowly.','Repeat on the opposite side.'],'Keep torso still; do not twist to lift.'],
['reversecurl','Reverse curls',['Biceps','Forearms'],'8–10 reps','Body weight or light dumbbells',['Stand with palms facing thighs.','Bend elbows with palms facing down as the weights rise.','Keep elbows close to ribs.','Lower slowly.'],'Use no weight at first if wrists cannot stay straight.'],
['sideRaise','Lateral raises',['Shoulders'],'8 reps','Body weight or light dumbbells',['Stand tall with hands at sides.','Bend elbows slightly.','Lift arms out to sides only to comfortable shoulder height.','Lower slowly.'],'Start without weights; avoid shrugging or swinging.'],
['frontRaise','Front raises',['Shoulders'],'8 reps','Body weight or light dumbbells',['Stand with hands in front of thighs.','Raise one arm forward to comfortable shoulder height.','Lower slowly.','Repeat on other side.'],'Start unweighted and keep lower back neutral.'],
['wallslide','Wall slides',['Shoulders','Upper back','Mobility'],'8 reps','Wall',['Stand against a wall with arms bent comfortably.','Slide arms upward as far as feels easy.','Keep shoulders relaxed and ribs down.','Slide arms slowly back down.'],'Avoid forcing contact with the wall or stretching into pain.'],
['external','Side-lying shoulder rotation',['Shoulders','Upper back'],'8 reps per side','Body weight',['Lie on one side with top elbow bent at 90 degrees.','Keep top elbow next to ribs.','Rotate forearm upward toward ceiling without moving elbow.','Lower slowly and switch sides.'],'Start without weight; small pain-free motion is enough.'],
['supportedrow','Supported single-arm row',['Middle back','Upper back','Biceps'],'10 reps per side','One dumbbell, fixed counter',['Stand beside a sturdy counter and support one hand on it.','Hinge forward at hips, holding a weight in free hand.','Pull free elbow back toward hip.','Lower slowly and switch sides.'],'Keep both feet stable and hips level.'],
['pronew','Prone W raises',['Upper back','Middle back','Shoulders'],'8 reps','Body weight',['Lie on stomach with forehead supported comfortably.','Bend elbows so arms form a W shape.','Gently lift hands and elbows just off floor.','Lower slowly.'],'Keep neck relaxed and do not lift your lower back.'],
['scap','Wall scapular push-ups',['Upper back','Shoulders'],'8–10 reps','Wall',['Stand facing wall, straight arms and palms on wall.','Without bending elbows, allow shoulder blades to move gently toward each other.','Push wall away to spread shoulder blades.','Return slowly.'],'Keep a small controlled movement; feet stay flat.'],
['hinge','Body-weight hip hinge',['Lower back','Glutes','Hamstrings'],'8–12 reps','Body weight',['Stand with knees slightly bent and hands on hips.','Push hips backward while leaning torso forward.','Stop at a gentle hamstring stretch.','Stand tall by bringing hips forward.'],'Keep full feet grounded and spine neutral.'],
['sitstand','Chair sit-to-stand',['Quads','Glutes','Hips'],'8–12 reps','Sturdy chair',['Sit toward front of a firm chair, feet flat.','Lean forward slightly from hips.','Push through both feet to stand.','Lower slowly back to chair.'],'Keep knees tracking over feet; use hand support if needed.'],
['wallsit','Wall sit',['Quads','Glutes'],'15–20 seconds','Wall',['Stand against wall with feet a little forward.','Slide down to a shallow comfortable bend at knees.','Keep feet flat and breathe normally.','Slide back up when ready.'],'Keep knees comfortable. Stop before form breaks down.'],
['hamwalk','Heel slides',['Hamstrings','Core'],'8 reps per side','Body weight',['Lie on back, knees bent and feet flat.','Slide one heel away until leg nearly straight.','Draw heel back toward you.','Switch sides.'],'Keep your back supported and move slowly.'],
['sidelying','Side-lying leg raises',['Hips','Glutes'],'10 reps per side','Body weight',['Lie on your side with bottom knee bent for balance.','Straighten top leg, toes facing forward.','Lift top leg a small distance.','Lower slowly and switch sides.'],'Do not roll your pelvis backward.'],
['adductor','Side-lying inner thigh lift',['Hips','Adductors'],'8 reps per side','Body weight',['Lie on one side with bottom leg straight.','Bend top knee and place foot comfortably on floor in front.','Gently lift bottom leg a few inches.','Lower and switch sides.'],'Keep hips stacked; use a small motion.'],
['seatedhip','Seated hip flexion',['Hip flexors','Hips'],'8–10 reps per side','Sturdy chair',['Sit tall with feet flat.','Lift one knee slightly toward chest.','Hold briefly without leaning back.','Lower slowly and switch.'],'Keep both hips on chair.'],
['seatedcalf','Seated calf raises',['Calves','Achilles tendon'],'10 reps','Sturdy chair',['Sit with knees bent and feet flat.','Gently lift both heels, keeping toes relaxed.','Pause briefly.','Lower heels slowly.'],'Do not add weight or force toes.','Skip with recurring foot or Achilles pain until checked.'],
['anklecircles','Seated ankle circles',['Ankles','Mobility'],'8 circles each direction','Sturdy chair',['Sit comfortably with one foot slightly off floor.','Make small slow circles with your foot.','Reverse the direction.','Switch feet.'],'Move gently without pushing into pain.'],
['seatedankle','Ankle pumps',['Ankles','Mobility'],'8–10 reps','Sturdy chair',['Sit with one leg relaxed.','Gently point foot away.','Draw toes back toward shin.','Repeat slowly then change feet.'],'Keep the range comfortable; stop if painful.'],
['wristext','Wrist extensions',['Wrists','Forearms'],'8–10 reps','Body weight or light dumbbell',['Sit and rest forearm on thigh with palm down.','Let hand extend slightly past knee.','Lift the back of your hand upward.','Lower slowly and switch.'],'Start without a weight; keep forearm supported.'],
['opencan','Forearm rotation',['Forearms','Wrists'],'8 reps per side','Body weight',['Sit with elbows bent and forearms supported.','Turn palm upward slowly.','Turn palm downward slowly.','Keep elbows still.'],'Do not force rotation or use weights initially.'],
['pelvic','Pelvic tilts',['Core','Lower back','Mobility'],'8–10 reps','Body weight',['Lie on back with knees bent.','Gently flatten lower back toward floor by tilting pelvis.','Breathe normally.','Relax back to neutral.'],'Use a small movement, not a forceful squeeze.'],
['march','Supine marching',['Core','Hip flexors'],'8 reps per side','Body weight',['Lie on back with knees bent and feet down.','Lift one foot a few inches off floor.','Keep pelvis still and lower the foot.','Switch sides.'],'Keep breathing; do not arch your back.'],
['thoracic','Open-book rotation',['Upper back','Mobility'],'6–8 reps per side','Body weight',['Lie on one side with knees bent and arms extended in front.','Slowly raise top arm and turn chest gently toward ceiling.','Keep knees together.','Return and switch sides.'],'Rotate comfortably, never force the shoulder down.'],
['reach','Seated overhead reach',['Shoulders','Mobility'],'8 reps','Sturdy chair',['Sit tall with arms by sides.','Raise both arms forward and upward comfortably.','Pause without arching your back.','Lower slowly.'],'Do not push through shoulder pain.']
);

const videoDemos = {
  "9090": {
    "tutorial": {
      "id": "f_7qIPxw6nE",
      "title": "How To Do 90 90 Hip Rotations",
      "source": "PureGym"
    },
    "demo": {
      "id": "BMUmyW1jepU",
      "title": "90/90 Hip Switches | Improve Hip Mobility & Rotational Control",
      "source": "uoasportsagility"
    }
  },
  "push": {
    "tutorial": {
      "id": "WDIpL0pjun0",
      "title": "How to do a Push-Up | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "Ql8PKKsDE70",
      "title": "Push Up - OPEX Exercise Library",
      "source": "OPEX Fitness"
    },
    "note": "Use the wall or incline version if regular push-ups are uncomfortable."
  },
  "press": {
    "tutorial": {
      "id": "uUGDRwge4F8",
      "title": "How To: Dumbbell Floor Press",
      "source": "ScottHermanFitness"
    },
    "demo": {
      "id": "jjlekYs1cfQ",
      "title": "Dumbbell Floor Press - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "shoulder": {
    "tutorial": {
      "id": "rO_iEImwHyo",
      "title": "Seated Dumbbell Shoulder Press | 2 Minute Tutorial",
      "source": "Max Euceda"
    },
    "demo": {
      "id": "HzIiNhHhhtA",
      "title": "Seated Dumbbell Shoulder Press",
      "source": "Renaissance Periodization"
    }
  },
  "kick": {
    "tutorial": {
      "id": "ShCYaoHmWmk",
      "title": "Dumbbell Kickback",
      "source": "LivestrongWoman"
    },
    "demo": {
      "id": "L7ePk5b8uN0",
      "title": "How To Perform A 2 Dumbbell Bent-over Tricep Kick Back Exercise",
      "source": "Dimitri Giankoulas"
    }
  },
  "row": {
    "tutorial": {
      "id": "TeUzJmU25Rc",
      "title": "How to Do a Bent-Over Row",
      "source": "LIVESTRONG"
    },
    "demo": {
      "id": "2MW94NxnGik",
      "title": "How To Do Bent Over Two Dumbbell Row | Exercise Demo",
      "source": "OriGym"
    }
  },
  "fly": {
    "tutorial": {
      "id": "JoCRRZ3zRtI",
      "title": "How to: Dumbbell Reverse Fly",
      "source": "HybridFitness"
    },
    "demo": {
      "id": "1s0W0ig2L1k",
      "title": "How To Do Dumbbell Bent Over Reverse Fly | Exercise Demo",
      "source": "OriGym"
    }
  },
  "rdl": {
    "tutorial": {
      "id": "aa57T45iFSE",
      "title": "How to do a Dumbbell Romanian Deadlift | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "m7wORx1DyG0",
      "title": "DB RDL (Exercise Library)",
      "source": "Horton Barbell"
    }
  },
  "bird": {
    "tutorial": {
      "id": "ZdAHe9_HeEw",
      "title": "How to do a Bird Dog | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "ww-6lRXvI9Y",
      "title": "Physical Therapy - Bird Dog Exercise",
      "source": "ChoosePT"
    }
  },
  "crunch": {
    "tutorial": {
      "id": "0OxOI3sAIrM",
      "title": "Bowflex® How-To | Crunches for Beginners",
      "source": "BowFlex"
    },
    "demo": {
      "id": "NnVhqMQRvmM",
      "title": "AB EXERCISE - How to do an abdominal crunch (ab crunch)",
      "source": "PureGym"
    }
  },
  "plank": {
    "tutorial": {
      "id": "A2b2EmIg0dA",
      "title": "How To Plank (Proper Form | Cues | Progressions)",
      "source": "E3 Rehab"
    },
    "demo": {
      "id": "3QZlgJ40LfU",
      "title": "Demonstration of a Forearm Plank",
      "source": "Hospital for Special Surgery"
    },
    "note": "Stick with the beginner or knee-supported version; skip harder progressions."
  },
  "sideplank": {
    "tutorial": {
      "id": "K2j96_L8wS8",
      "title": "Bent Knee Side Plank – Core exercise",
      "source": "TurnFit"
    },
    "demo": {
      "id": "zP1WOxdPSSk",
      "title": "Bent Knee Side Plank - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "deadbug": {
    "tutorial": {
      "id": "bxn9FBrt4-A",
      "title": "How to do a Dead Bug | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "EJdSgLEnxBk",
      "title": "Dead Bug - Opposite Arm & Leg",
      "source": "Power Athlete"
    }
  },
  "squat": {
    "tutorial": {
      "id": "nfX7IFK9UNI",
      "title": "How to do a Goblet Squat  | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "Xjo_fY9Hl9w",
      "title": "How To Do A DUMBBELL GOBLET SQUAT | Exercise Demonstration Video and Guide",
      "source": "Live Lean TV Daily Exercises"
    }
  },
  "lunge": {
    "tutorial": {
      "id": "u_zSfK5ZFU4",
      "title": "Reverse Lunge Exercise: Proper Form",
      "source": "BuiltLean"
    },
    "demo": {
      "id": "WGLZEcxnggY",
      "title": "Bodyweight Reverse Lunge | Exercise Demo | Coaching Software | QuickCoach",
      "source": "QuickCoach"
    },
    "note": "Use body weight only and skip lunges if your foot or Achilles hurts."
  },
  "bridge": {
    "tutorial": {
      "id": "PhTDzR0TpZs",
      "title": "How to Do a Glute Bridge Exercise: A Guide from Physical Therapists",
      "source": "Hinge Health"
    },
    "demo": {
      "id": "R1OXPHRqehw",
      "title": "How to do a glute bridge.",
      "source": "Cleveland Clinic"
    }
  },
  "knee": {
    "tutorial": {
      "id": "zRpLATPywZA",
      "title": "Proper Exercise Form: Standing Knee Raises",
      "source": "99 Walks"
    },
    "demo": {
      "id": "zTOP9vrrrxg",
      "title": "2. Office physical therapy: Standing hip flexor march",
      "source": "Rose Physical Therapy Group"
    }
  },
  "clam": {
    "tutorial": {
      "id": "2c5xiz4q7ow",
      "title": "Clam Shell Exercise",
      "source": "Margaret Martin, Physical Therapist"
    },
    "demo": {
      "id": "7iXpLxKs1sY",
      "title": "Clamshell Exercise",
      "source": "PhysioplusHG"
    }
  },
  "stretch": {
    "tutorial": {
      "id": "DXuStgWuJV8",
      "title": "How to do a hip flexor stretch | Bupa Health",
      "source": "Bupa Health"
    },
    "demo": {
      "id": "aCWCxkFJ89c",
      "title": "How to Do a Half Kneeling Hip Flexor Stretch",
      "source": "Your House Fitness"
    }
  },
  "curl": {
    "tutorial": {
      "id": "IOOU5yChBhk",
      "title": "Instructional Fitness – Hammer Curls",
      "source": "Instructionalfitness"
    },
    "demo": {
      "id": "3mmoTAOcim4",
      "title": "How To Do Dumbbell Hammer Curl | Exercise Demo",
      "source": "OriGym"
    }
  },
  "wrist": {
    "tutorial": {
      "id": "qMtmHwaCmYI",
      "title": "How To: Seated Wrist Curl",
      "source": "ScottHermanFitness"
    },
    "demo": {
      "id": "kEXbp67nJDc",
      "title": "Dumbbell Seated Wrist Curls",
      "source": "Train With Cuz"
    }
  },
  "farmer": {
    "tutorial": {
      "id": "h3I-fD7RYgE",
      "title": "Farmers Hold",
      "source": "Dr Donald A Ozello DC, NSCA-CPT"
    },
    "demo": {
      "id": "Pvm5omaqlz4",
      "title": "How to | Dumbbell Farmers Carry Hold",
      "source": "Mayhem Athlete"
    }
  },
  "calf": {
    "tutorial": {
      "id": "k8ipHzKeAkQ",
      "title": "Exercises with an Athletic Trainer: Standing Calf Raises",
      "source": "Children's Hospital Colorado"
    },
    "demo": {
      "id": "4rgR6KtyHzI",
      "title": "Standing double heel raises",
      "source": "NHS inform"
    },
    "note": "Only when pain-free and medically cleared for recurring pain. Do not add weight."
  },
  "tib": {
    "tutorial": {
      "id": "gW0fVWA0Uko",
      "title": "Great exercise for your shins: Tibialis Raises",
      "source": "Matthias von HNL Physiotherapie"
    },
    "demo": {
      "id": "VzIcGAgBiaM",
      "title": "Tibialis Wall Raises (Exercise Demo)",
      "source": "The Barefoot Sprinter"
    }
  },
  "toe": {
    "tutorial": {
      "id": "QVZpBSVV9js",
      "title": "How to Do a Toe Yoga Exercise: A Guide from Physical Therapists",
      "source": "Hinge Health"
    },
    "demo": {
      "id": "SbQ2RYxbppE",
      "title": "Toe Yoga Exercise for Plantar Fasciitis",
      "source": "Sharp HealthCare"
    },
    "note": "Gentle seated movement only; recurring toe pain needs assessment first."
  },
  "wallpush": {
    "tutorial": {
      "id": "ZUuYbRgcHmg",
      "title": "How to Do a Wall Push-Up",
      "source": "AARP Answers"
    },
    "demo": {
      "id": "QpMTk21EmaM",
      "title": "Wall Push Up - HASfit Push Up Exercise Demonstration - Beginner Push Ups - Easy Pushup",
      "source": "HASfit"
    }
  },
  "inclinepush": {
    "tutorial": {
      "id": "0JUrOH--Kdk",
      "title": "How to do an Incline Push-Up | Proper Form & Technique | NASM",
      "source": "National Academy of Sports Medicine (NASM)"
    },
    "demo": {
      "id": "yAbg3_pJKvw",
      "title": "How To Do An Incline Push Up",
      "source": "PureGym"
    }
  },
  "kneepush": {
    "tutorial": {
      "id": "N6QpUib22eU",
      "title": "How to do Knee Push-Up | Joanna Soh",
      "source": "Joanna Soh"
    },
    "demo": {
      "id": "X9sGmsGYYE0",
      "title": "How To Press Up From Knees (Modified Press Up)",
      "source": "PureGym"
    },
    "note": "Keep knees supported; stop if any joint hurts."
  },
  "squeeze": {
    "tutorial": {
      "id": "1iQt5BwSWYg",
      "title": "How To Do A Dumbbell Squeeze Press",
      "source": "PureGym"
    },
    "demo": {
      "id": "148apBtmngY",
      "title": "Dumbbell Floor Crush Press - OPEX Exercise Library",
      "source": "OPEX Fitness"
    },
    "note": "The tutorial shows the squeeze technique on a bench; the demonstration shows the floor version. Use the floor version in the written steps."
  },
  "onepress": {
    "tutorial": {
      "id": "j_VYaFbPaVI",
      "title": "How To: Single Arm Dumbbell Floor Press",
      "source": "Fitness Lab"
    },
    "demo": {
      "id": "Q1aqB3gzQd8",
      "title": "Single Arm Dumbbell Floor Press - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "closepress": {
    "tutorial": {
      "id": "I1Rdag-8dHY",
      "title": "Close-Grip Dumbbell Presses on the Floor - Terry Fitness",
      "source": "MypersonaltrainerTv"
    },
    "demo": {
      "id": "gDO6U_C1ktE",
      "title": "How to Do：DUMBBELL CLOSE GRIP FLOOR PRESS",
      "source": "Leap Fitness"
    }
  },
  "curlbasic": {
    "tutorial": {
      "id": "xxgxVU1NsNc",
      "title": "Alternating Dumbbell Curl",
      "source": "LivestrongWoman"
    },
    "demo": {
      "id": "o2Tma5Cek48",
      "title": "Alternating Dumbbell Curl - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "concurl": {
    "tutorial": {
      "id": "Rz1KZN79trs",
      "title": "Instructional Fitness – Concentration Curls",
      "source": "Instructionalfitness"
    },
    "demo": {
      "id": "Xc47YLxFftQ",
      "title": "Seated Concentration Curl - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "crosscurl": {
    "tutorial": {
      "id": "0jLf1MYSp3c",
      "title": "Cross-Body Hammer Curl by Jim Stoppani",
      "source": "Jim Stoppani, PhD"
    },
    "demo": {
      "id": "buP9fSqWcw4",
      "title": "How To Do Cross Body Hammer Curl | Exercise Demo",
      "source": "OriGym"
    }
  },
  "reversecurl": {
    "tutorial": {
      "id": "EoYWMB856cA",
      "title": "Dumbbell Reverse Curl",
      "source": "LivestrongWoman"
    },
    "demo": {
      "id": "hUA-fIpM7nA",
      "title": "Dumbbell Reverse Curl - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "sideRaise": {
    "tutorial": {
      "id": "PzsMitRdI_8",
      "title": "How to do the Dumbbell Lateral Raise | 2 Minute Tutorial",
      "source": "Max Euceda"
    },
    "demo": {
      "id": "XPPfnSEATJA",
      "title": "How to do a Dumbbell Lateral Raise",
      "source": "National Academy of Sports Medicine"
    }
  },
  "frontRaise": {
    "tutorial": {
      "id": "2ZS1Ae5n90M",
      "title": "Instructional Fitness – Dumbbell Front Raises",
      "source": "Instructionalfitness"
    },
    "demo": {
      "id": "c4EhnuYZQI8",
      "title": "Dumbbell Alternating Front Raise",
      "source": "FITTR"
    }
  },
  "wallslide": {
    "tutorial": {
      "id": "rw35lIr2LjA",
      "title": "Sports Injury Prevention PT – Scapular Wall Slides",
      "source": "Mary Free Bed Rehabilitation Hospital"
    },
    "demo": {
      "id": "f7Agqq0S1bI",
      "title": "HOW TO: Standing Wall Slide",
      "source": "Fight Fitness"
    }
  },
  "external": {
    "tutorial": {
      "id": "sOODKfjE9Io",
      "title": "Side Lying Shoulder External Rotation (ER)",
      "source": "Hope Physical Therapy and Aquatics"
    },
    "demo": {
      "id": "8WH-jHa4r8M",
      "title": "Side lying shoulder external rotation",
      "source": "TrackActive"
    },
    "note": "Start without weight, even if a clip shows a dumbbell."
  },
  "supportedrow": {
    "tutorial": {
      "id": "ZRSGpBUVcNw",
      "title": "How To Do Single Arm Dumbbell Rows",
      "source": "PureGym"
    },
    "demo": {
      "id": "wi1k4tFbNUU",
      "title": "Single Arm Dumbbell Row - HASfit Back Exercise Demonstration - One Dumbbell Row - Supported Row",
      "source": "HASfit"
    },
    "note": "Use a fixed counter or sturdy support, and light weights."
  },
  "pronew": {
    "tutorial": {
      "id": "tl9GV1DjwYs",
      "title": "Prone W Raises Tutorial | Strengthen Your Posture, Back, Shoulders, Improve Neck & Shoulder Pain",
      "source": "FitFx Training"
    },
    "demo": {
      "id": "gkfzlPsjg9s",
      "title": "Prone W",
      "source": "Hope Physical Therapy and Aquatics"
    }
  },
  "scap": {
    "tutorial": {
      "id": "4MWVYOqxdC8",
      "title": "Shoulder Blade Push Ups for Scapular Stability with Jamie Snow",
      "source": "Body Works Sports Physiotherapy"
    },
    "demo": {
      "id": "lFIVKfKsfsE",
      "title": "Wall Scapular Push-Up: Straight-Arm Serratus Activation",
      "source": "Joel Neris"
    }
  },
  "hinge": {
    "tutorial": {
      "id": "2W_gXhut5S8",
      "title": "How to Do a Hip Hinge: A Guide from Physical Therapists",
      "source": "Hinge Health"
    },
    "demo": {
      "id": "e3bJ56AgCss",
      "title": "Bodyweight Hip Hinge Demonstration",
      "source": "Simon Wallgren"
    }
  },
  "sitstand": {
    "tutorial": {
      "id": "3rURYQYkoQs",
      "title": "Sit-to-Stands – Your Exercise Solution (YES)",
      "source": "Arthritis Foundation"
    },
    "demo": {
      "id": "ITv-_BkcrD0",
      "title": "Sit to Stand",
      "source": "Baptist Health"
    }
  },
  "wallsit": {
    "tutorial": {
      "id": "JaZNYM3zAP0",
      "title": "How To Do a Wall Sit | The Right Way",
      "source": "Well+Good"
    },
    "demo": {
      "id": "CoGaiX4P_BQ",
      "title": "Wall Sit - OPEX Exercise Library",
      "source": "OPEX Fitness"
    }
  },
  "hamwalk": {
    "tutorial": {
      "id": "BDHDebaYh-E",
      "title": "Supine Heel Slides",
      "source": "Restore Physical Therapy, LLC"
    },
    "demo": {
      "id": "c-gRSlCfNZE",
      "title": "Heel Slides in Supine",
      "source": "MSK Medicine"
    },
    "note": "Use the unweighted, bent-knee version in the written guide."
  },
  "sidelying": {
    "tutorial": {
      "id": "IjDSMpSTklg",
      "title": "Side Lying Leg Lifts",
      "source": "Margaret Martin, Physical Therapist"
    },
    "demo": {
      "id": "ifF1BPzUwU4",
      "title": "Side Lying Hip Abduction",
      "source": "MyPhysioRehab"
    }
  },
  "adductor": {
    "tutorial": {
      "id": "lhwT35sshrI",
      "title": "Side Lying Hip Adduction",
      "source": "Baptist Health"
    },
    "demo": {
      "id": "nCkyjl20TFQ",
      "title": "Side-Lying Adductor Leg Raises",
      "source": "Elite Performance Institute"
    }
  },
  "seatedhip": {
    "tutorial": {
      "id": "6gOv516iooU",
      "title": "Seated Hip Flexion - Ask Doctor Jo",
      "source": "AskDoctorJo"
    },
    "demo": {
      "id": "gWVWKWwn2LM",
      "title": "Seated Hip Flexor Marching",
      "source": "MaxWell Nutrition"
    }
  },
  "seatedcalf": {
    "tutorial": {
      "id": "BxfKOyI8sUg",
      "title": "How to Do a Seated Calf Raise: A Guide from Physical Therapists",
      "source": "Hinge Health"
    },
    "demo": {
      "id": "1L_19ECNpX4",
      "title": "Seated Heel Raises Stretch - Physical Therapy Exercises",
      "source": "TSAOG Orthopaedics & Spine"
    },
    "note": "Only practice if pain-free and cleared when needed; no added weight."
  },
  "anklecircles": {
    "tutorial": {
      "id": "mzTQGYGI0Ng",
      "title": "Ankle Circles – Ask Doctor Jo",
      "source": "AskDoctorJo"
    },
    "demo": {
      "id": "8pfVPBQ2Okk",
      "title": "BORT Ankle Exercises | Beginner Seated Ankle Circles",
      "source": "BORT GmbH"
    },
    "note": "You can sit comfortably on a chair for the same gentle ankle movement."
  },
  "seatedankle": {
    "tutorial": {
      "id": "beOqeaU61Fg",
      "title": "Doing Ankle Pump Exercises as Physical Therapy Treatment",
      "source": "eHowFitness"
    },
    "demo": {
      "id": "Ow8AQubtCCI",
      "title": "4 - Seated Ankle Pumps",
      "source": "PhysioMax Wellness"
    }
  },
  "wristext": {
    "tutorial": {
      "id": "fRVlCqyAzBw",
      "title": "Tennis Elbow Exercises | Wrist Extension with Dumbbell",
      "source": "Physio Logic NYC"
    },
    "demo": {
      "id": "6TtkRqPjmsg",
      "title": "Seated Wrist Extension With Dumbbell",
      "source": "OrthoIndy"
    },
    "note": "Start without weight. Follow the written instructions rather than treating these videos as a rehab prescription."
  },
  "opencan": {
    "tutorial": {
      "id": "VV7zsl6LafM",
      "title": "Forearm Pronation Supination",
      "source": "Baptist Health"
    },
    "demo": {
      "id": "ZY-OIuj8qOE",
      "title": "How to Do Seated Forearm Pronation and Supination AROM Exercise | 30 Seconds |MedBridge",
      "source": "Medbridge"
    },
    "note": "Use no weight. Keep the movement gentle and controlled."
  },
  "pelvic": {
    "tutorial": {
      "id": "4j0vN1WEIyg",
      "title": "Posterior Pelvic Tilt Exercise",
      "source": "HCA HealthONE"
    },
    "demo": {
      "id": "-AWtsAzHBp4",
      "title": "OrthoIndy Exercises | Supine Posterior Pelvic Tilt",
      "source": "OrthoIndy"
    }
  },
  "march": {
    "tutorial": {
      "id": "4Xx3Ibpn83A",
      "title": "Supine Marching | B3 Physical Therapy",
      "source": "Cara Giusti, PT, DPT"
    },
    "demo": {
      "id": "B-BdRV5eOdw",
      "title": "Supine Marches - Top 5 Warm-Up Exercises For Dancers - Zion Physical Therapy",
      "source": "Zion Physical Therapy"
    }
  },
  "thoracic": {
    "tutorial": {
      "id": "R-_gy9GUd2M",
      "title": "Open Book Stretch | Direct Physical Therapy Yonkers",
      "source": "Direct Physical Therapy – Yonkers"
    },
    "demo": {
      "id": "j-JoxWp3cSI",
      "title": "Side Lying Open Book",
      "source": "Seattle Fire Department"
    }
  },
  "reach": {
    "tutorial": {
      "id": "aJBEW7a4ADc",
      "title": "Seated Overhead Stretch",
      "source": "California Mobility"
    },
    "demo": {
      "id": "jFM-Hg9V8fM",
      "title": "Home Exercise: Seated Arm Raise",
      "source": "The Chair Lady"
    },
    "note": "The demonstration raises arms out to the sides; follow the comfortable forward reach in the written guide if preferred."
  }
};
function escapeVideoText(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function videoChoice(id,kind,v){
 const label=kind==='tutorial'?'Tutorial':'Demonstration';
 const buttonLabel=kind==='tutorial'?'Watch tutorial':'Watch demo';
 return '<div class="video-choice" style="margin-top:12px"><div class="video-meta"><strong>'+label+'</strong><p>'+escapeVideoText(v.title)+' <span class="video-source">· '+escapeVideoText(v.source)+'</span></p></div>'+
 '<div class="video-actions"><button type="button" class="secondary video-btn" data-video="'+id+'" data-kind="'+kind+'" aria-expanded="false">▶ '+buttonLabel+'</button>'+
 '<a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+label.toLowerCase()+' on YouTube">Open on YouTube</a></div><div class="video-frame" hidden></div></div>';
}
function videoCard(id){
 const v=videoDemos[id];if(!v)return '';
 return '<section class="video-demo" aria-label="Exercise videos">'+
 '<div class="video-meta"><strong>Learn the movement</strong><p>Start with the tutorial, then use the demonstration as a form reference. Follow the beginner instructions above for weights and repetitions.</p></div>'+
 videoChoice(id,'tutorial',v.tutorial)+videoChoice(id,'demo',v.demo)+
 (v.note?'<p class="video-note">'+escapeVideoText(v.note)+'</p>':'')+'</section>';
}
function closeVideo(button){
 const box=button.closest('.video-choice').querySelector('.video-frame');
 box.replaceChildren();box.hidden=true;
 button.textContent=button.dataset.kind==='tutorial'?'▶ Watch tutorial':'▶ Watch demo';
 button.setAttribute('aria-expanded','false');
}
function closeAllVideos(){
 document.querySelectorAll('.video-btn[aria-expanded="true"]').forEach(closeVideo);
}
function toggleVideo(button){
 stopNarration();
 const video=videoDemos[button.dataset.video]?.[button.dataset.kind];
 const box=button.closest('.video-choice').querySelector('.video-frame');
 if(!video)return;
 const wasOpen=!box.hidden;
 closeAllVideos();
 if(wasOpen)return;
 const iframe=document.createElement('iframe');
 iframe.src='https://www.youtube-nocookie.com/embed/'+video.id+'?rel=0&playsinline=1';
 iframe.title=video.title;iframe.loading='lazy';iframe.allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
 box.replaceChildren(iframe);box.hidden=false;button.textContent='Hide video';button.setAttribute('aria-expanded','true');
}

let activeNarration=null;
function narrationAvailable(){return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window}
function stopNarration(){
 const old=activeNarration;activeNarration=null;
 if(narrationAvailable()&&old)window.speechSynthesis.cancel();
 if(old){old.button.textContent='Listen to step-by-step';old.button.setAttribute('aria-pressed','false');old.status.textContent='';}
}
function narrationCard(id){
 return '<div style="margin-top:12px"><button type="button" class="secondary" data-narrate="'+id+'" aria-pressed="false">Listen to step-by-step</button><p class="tip" data-narration-status aria-live="polite" style="margin:6px 0 0"></p></div>';
}
function startNarration(button){
 if(activeNarration?.button===button){stopNarration();return}
 stopNarration();
 const card=button.closest('.exercise'),status=button.parentElement.querySelector('[data-narration-status]'),exercise=byId[button.dataset.narrate];
 if(!exercise)return;
 card.querySelector('details').open=true;
 if(!narrationAvailable()){status.textContent='Audio is not supported in this browser. Follow the written steps above.';return;}
 const [id,name,tags,dose,equipment,steps,tip,warning]=exercise;
 const chunks=[...(warning?[{text:warning,label:'Safety note'}]:[]),...steps.map((text,i)=>({text:'Step '+(i+1)+'. '+text,label:'Step '+(i+1)+' of '+steps.length})),{text:'Form and pressure. '+tip,label:'Form and pressure'}];
 const current={button,status};activeNarration=current;button.textContent='Stop instructions';button.setAttribute('aria-pressed','true');
 function speak(i){
  if(activeNarration!==current)return;
  if(i>=chunks.length){stopNarration();status.textContent='Guide complete.';return;}
  const chunk=chunks[i];status.textContent=chunk.label;
  const voice=new SpeechSynthesisUtterance(chunk.text);voice.lang='en-US';voice.rate=0.88;
  current.voice=voice;
  voice.onend=()=>speak(i+1);
  voice.onerror=()=>{if(activeNarration===current){stopNarration();status.textContent='Audio could not play. The written steps are open above.';}};
  try{window.speechSynthesis.speak(voice)}catch{stopNarration();status.textContent='Audio could not play. The written steps are open above.';}
 }
 speak(0);
}

const byId=Object.fromEntries(exercises.map(e=>[e[0],e]));
const routines={
 A:{title:'Workout A',type:'Full-body strength',description:'Push, pull, squat and build a stable core.',ids:['push','squat','row','bridge','shoulder','plank']},
 B:{title:'Workout B',type:'Full-body strength',description:'Strengthen your back, hips, chest and arms.',ids:['press','rdl','fly','curl','clam','bird','deadbug']},
 M:{title:'Light mobility',type:'Recovery & movement',description:'Move gently through your hips and practice control.',ids:['9090','knee','stretch']}
};
const groups=['All exercises','Chest','Shoulders','Triceps','Biceps','Upper back','Middle back','Lower back','Core','Hips','Hip flexors','Glutes','Quads','Hamstrings','Forearms','Wrists','Grip','Calves','Achilles tendon','Ankles','Toes','Feet','Adductors','Mobility'];
const $=s=>document.querySelector(s);
let selected=new Set(read('creasefit-selected',[]));
let active=null, filter='All exercises', sets=read('creasefit-sets',2);
let checks=read('creasefit-checks',{});
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
function page(p){stopNarration();closeAllVideos();if(p!=='library')closeSelectionMenu();for(const id of ['home','library','session'])$('#'+id).hidden=id!==p;document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===(p==='session'?'home':p)));window.scrollTo({top:0,behavior:'instant'})}
function browse(g='All exercises'){filter=g;$('#filter').value=g;$('#search').value='';page('library');renderLibrary()}
function card(e,session=false){
 const [id,name,tags,dose,equipment,steps,tip,warning]=e;
 const target=active==='M'?1:sets,key=active+'-'+id;
 const checkHtml=session?'<div class="set-list">'+Array.from({length:target},(_,i)=>'<label class="set-box"><input type="checkbox" data-check="'+id+'" data-set="'+i+'" '+(checks[key]?.[i]?'checked':'')+'> '+(active==='M'?'Done':'Set '+(i+1))+'</label>').join('')+'</div>':'';
 const selectHtml=session?'':'<label class="set-box exercise-select"><input type="checkbox" data-select="'+id+'" '+(selected.has(id)?'checked':'')+'> Add to my session</label>';
 return '<article class="exercise compact-exercise" data-exercise="'+id+'"><details class="exercise-detail"><summary><span class="exercise-heading"><span class="exercise-name">'+name+'</span><span class="exercise-chevron" aria-hidden="true">⌄</span></span><span class="badges">'+tags.map(t=>'<span class="badge">'+t+'</span>').join('')+'</span><span class="dose">'+dose+' · '+equipment+'</span>'+(warning?'<span class="warning exercise-warning">'+warning+'</span>':'')+'<span class="exercise-open-hint">View instructions & videos</span></summary>'+
 '<div class="exercise-content"><ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+'</ol><p class="tip"><strong>Form & pressure:</strong> '+tip+'</p>'+narrationCard(id)+videoCard(id)+(session?'':'<button class="secondary single" data-single="'+id+'" style="margin-top:12px">Practice this exercise</button>')+'</div></details>'+
 checkHtml+selectHtml+'</article>';
}
function matching(){const q=$('#search').value.trim().toLowerCase();return exercises.filter(e=>(filter==='All exercises'||e[2].includes(filter))&&(!q||[e[1],...e[2],e[4]].join(' ').toLowerCase().includes(q)))}
function renderLibrary(){stopNarration();closeAllVideos();let list=matching();$('#resultCount').textContent=list.length+' exercise'+(list.length===1?'':'s');$('#exerciseGrid').innerHTML=list.map(e=>card(e)).join('')||'<p>No matching exercises. Try a different search.</p>'}
function sessionData(){if(active==='custom')return {title:'Custom session',description:'Practice your selected exercises at a comfortable level.',ids:[...selected]};if(routines[active])return routines[active];if(active?.startsWith('single:')){const id=active.split(':')[1];return {title:byId[id][1],description:'Practice at a comfortable level.',ids:[id]}}return null}
function openSession(id){active=id;page('session');renderSession()}
function renderSession(){stopNarration();closeAllVideos();const s=sessionData();if(!s)return;$('#sessionTitle').textContent=s.title;$('#sessionDescription').textContent=s.description;$('#sets').value=sets;$('#sets').disabled=active==='M';$('#clearActiveSession').hidden=active!=='custom';$('#setHint').textContent=active==='M'?'Move gently. Skip any exercise that causes pain.':'Choose a comfortable amount. Three sets are optional as your technique and recovery improve.';$('#sessionGrid').innerHTML=s.ids.map(id=>card(byId[id],true)).join('');progress()}
function progress(){let s=sessionData();if(!s)return;let n=0;for(let id of s.ids){if((checks[active+'-'+id]||[]).slice(0,active==='M'?1:sets).some(Boolean))n++}$('#sessionProgress').textContent=n===0?'Ready when you are':n+' exercise'+(n===1?'':'s')+' practiced'}
$('#routineGrid').innerHTML=Object.entries(routines).map(([id,r])=>'<button class="routine" data-routine="'+id+'"><span class="tag">'+r.type+'</span><h3>'+r.title+'</h3><p>'+r.description+'</p><span class="start">Open workout</span></button>').join('');
$('#homeGroups').innerHTML=groups.slice(1).map(g=>'<button class="group" data-group="'+g+'">'+g+'<span>'+exercises.filter(e=>e[2].includes(g)).length+' exercises</span></button>').join('');
$('#filter').innerHTML=groups.map(g=>'<option>'+g+'</option>').join('');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.narrate){startNarration(b);return;}if(b.dataset.video){toggleVideo(b);return;}if(b.dataset.page==='home')page('home');if(b.dataset.page==='library')browse();if(b.dataset.group)browse(b.dataset.group);if(b.dataset.routine)openSession(b.dataset.routine);if(b.dataset.single)openSession('single:'+b.dataset.single)});
document.addEventListener('toggle',e=>{const details=e.target;if(!details.matches?.('.exercise-detail')||details.open)return;details.querySelectorAll('.video-btn[aria-expanded="true"]').forEach(closeVideo);if(activeNarration&&details.contains(activeNarration.button))stopNarration()},true);
let selectionPinned=false;
setupSelectionMenu();
selectionStatus();
$('#start').onclick=()=>$('#routines').scrollIntoView({behavior:'smooth'});
$('.brand').onclick=e=>{e.preventDefault();page('home')};$('#search').oninput=renderLibrary;$('#filter').onchange=e=>{filter=e.target.value;renderLibrary()};

function setupSelectionMenu(){
 const button=$('#customStart'), wrap=document.createElement('div');
 wrap.className='selection-menu';
 button.before(wrap);wrap.append(button);
 const toggle=document.createElement('button');
 toggle.type='button';toggle.id='selectionToggle';toggle.className='secondary selection-toggle';toggle.setAttribute('aria-label','Review selected exercises');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','selectionPanel');toggle.textContent='▾';
 const panel=document.createElement('section');panel.id='selectionPanel';panel.className='selection-panel';panel.hidden=true;panel.setAttribute('aria-label','Selected exercises');
 panel.innerHTML='<div class="selection-panel-header"><strong>Selected exercises</strong><span id="selectionCount" aria-live="polite"></span></div><ul id="selectionList"></ul><p id="selectionEmpty">Select exercises from any muscle group to build your session.</p>';
 wrap.append(toggle,panel);
 const clear=document.createElement('button');clear.type='button';clear.className='secondary clear-selection';clear.id='clearSelection';clear.textContent='Clear session';clear.disabled=true;clear.addEventListener('click',clearCustomSession);wrap.before(clear);
 const clearActive=document.createElement('button');clearActive.type='button';clearActive.id='clearActiveSession';clearActive.className='secondary clear-selection';clearActive.textContent='Clear session';clearActive.hidden=true;clearActive.addEventListener('click',clearCustomSession);$('#reset').before(clearActive);
 const hover=window.matchMedia('(hover: hover) and (pointer: fine)');
 wrap.addEventListener('mouseenter',()=>{if(hover.matches&&selected.size)showSelectionMenu(true)});
 wrap.addEventListener('mouseleave',()=>{if(hover.matches&&!selectionPinned&&!wrap.contains(document.activeElement))showSelectionMenu(false)});
 toggle.addEventListener('click',()=>{if(selectionPinned){selectionPinned=false;showSelectionMenu(false)}else{selectionPinned=true;showSelectionMenu(true)}});
 wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget)&&!selectionPinned&&!wrap.matches(':hover'))showSelectionMenu(false)});
 document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))closeSelectionMenu()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){closeSelectionMenu();toggle.focus()}});
 panel.addEventListener('click',e=>{
  const item=e.target.closest('[data-open-selection]');if(item){openSelectedExercise(item.dataset.openSelection);return;}
  const remove=e.target.closest('[data-remove-selection]');if(!remove)return;
  const id=remove.dataset.removeSelection;
  selected.delete(id);syncSelection();
  const next=panel.querySelector('[data-remove-selection]');(next||toggle).focus();
 });
 const css=document.createElement('style');
 css.textContent='.compact-exercise .exercise-detail{border-top:0;padding-top:0}.exercise-detail>summary{list-style:none;display:block;cursor:pointer;color:var(--ink)}.exercise-detail>summary::-webkit-details-marker{display:none}.exercise-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.exercise-name{font-size:21px;font-weight:750;letter-spacing:-.4px;line-height:1.25}.exercise-chevron{flex:none;font-size:24px;color:var(--green);line-height:1;transition:transform .15s}.exercise-detail[open] .exercise-chevron{transform:rotate(180deg)}.exercise-detail .badges{display:flex;margin-top:8px;margin-bottom:8px}.exercise-detail .dose{display:block;margin-bottom:4px}.exercise-warning{display:block;margin:8px 0}.exercise-open-hint{display:block;color:var(--green);font-size:13px;font-weight:650}.exercise-detail[open] .exercise-open-hint{display:none}.exercise-content{margin-top:12px;border-top:1px solid var(--line);padding-top:4px}.exercise-select{margin-top:12px}.compact-exercise:has(.exercise-select input:checked){border-color:#81a080}.custom-bar{flex-wrap:wrap}.custom-bar .results{margin-right:auto}.clear-selection{color:#8a3a32;border-color:#d2b7b1}.clear-selection:disabled{opacity:.45;cursor:default}.selection-item{padding:4px 0;border:0;background:transparent;font:inherit;text-align:left;color:var(--green);cursor:pointer;flex:1}.selection-item:hover{text-decoration:underline}.selection-menu .selection-remove{font-size:22px;line-height:1;width:34px;padding:4px}.session-top{flex-wrap:wrap}.session-top .clear-selection{margin-left:auto}@media(max-width:480px){.custom-bar .results{width:100%}.session-top .clear-selection{margin-left:0}}.selection-menu{display:flex;align-items:stretch;position:relative;gap:0;flex-shrink:0}.selection-menu #customStart{border-radius:8px 0 0 8px}.selection-menu .selection-toggle{border-left:0;border-radius:0 8px 8px 0;padding:10px 12px;min-width:45px;font-size:18px;line-height:1}.selection-panel{position:absolute;z-index:25;right:0;top:100%;width:min(350px,calc(100vw - 32px));background:white;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 35px #17342222;padding:15px;text-align:left;color:var(--ink)}.selection-panel-header{display:flex;align-items:center;justify-content:space-between;gap:12px}.selection-panel-header span{font-size:14px;color:var(--muted)}.selection-panel ul{list-style:none;margin:10px 0 0;padding:0}.selection-panel li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--line);font-size:15px}.selection-remove{border:1px solid var(--line);border-radius:7px;background:white;color:var(--green);padding:5px 8px;min-height:34px;font-size:14px;font-weight:600;flex-shrink:0}.selection-remove:hover{background:#edf1e8}.selection-panel p{font-size:14px;color:var(--muted);margin:10px 0 0}.selection-panel[hidden]{display:none!important}@media(max-width:380px){.custom-bar{align-items:flex-end;flex-wrap:wrap}.selection-menu{margin-left:auto}}';
 document.head.append(css);
}
function showSelectionMenu(open){const panel=$('#selectionPanel'),toggle=$('#selectionToggle');if(!panel)return;panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
function closeSelectionMenu(){selectionPinned=false;showSelectionMenu(false)}
function selectionStatus(){
 const b=$('#customStart');b.textContent='Practice selected ('+selected.size+')';b.disabled=!selected.size;const clear=$('#clearSelection');if(clear)clear.disabled=!selected.size;
 const list=$('#selectionList');if(!list)return;
 $('#selectionCount').textContent=selected.size+' selected';
 $('#selectionEmpty').hidden=selected.size>0;
 list.replaceChildren();
 for(const id of selected){const e=byId[id];if(!e)continue;const li=document.createElement('li'),name=document.createElement('button'),remove=document.createElement('button');name.type='button';name.className='selection-item';name.dataset.openSelection=id;name.textContent=e[1];remove.type='button';remove.className='selection-remove';remove.dataset.removeSelection=id;remove.textContent='×';remove.title='Remove '+e[1];remove.setAttribute('aria-label','Remove '+e[1]);li.append(name,remove);list.append(li)}
}

function syncSelection(){
 save('creasefit-selected',[...selected]);
 document.querySelectorAll('[data-select]').forEach(box=>{box.checked=selected.has(box.dataset.select)});
 selectionStatus();
}
function clearCustomSession(){
 if(!selected.size)return;
 if(!confirm('Clear the selected exercises and custom session checks?'))return;
 selected.clear();
 for(const key of Object.keys(checks)){if(key.startsWith('custom-'))delete checks[key]}
 save('creasefit-checks',checks);syncSelection();closeSelectionMenu();
 if(!$('#session').hidden&&active==='custom'){active=null;browse(filter);}
}
function openSelectedExercise(id){
 closeSelectionMenu();
 let card=$('#exerciseGrid').querySelector('[data-exercise="'+id+'"]');
 if(!card){browse('All exercises');card=$('#exerciseGrid').querySelector('[data-exercise="'+id+'"]')}
 if(!card)return;
 const details=card.querySelector('details');details.open=true;details.querySelector('summary').focus();card.scrollIntoView({behavior:'smooth',block:'center'});
}
$('#exerciseGrid').onchange=e=>{if(!e.target.matches('[data-select]'))return;const id=e.target.dataset.select;if(e.target.checked){if(selected.size>=6){e.target.checked=false;alert('Choose up to six exercises for a balanced session.');return}selected.add(id)}else selected.delete(id);syncSelection()};
$('#customStart').onclick=()=>{closeSelectionMenu();openSession('custom')};
$('#sets').onchange=e=>{sets=Number(e.target.value);save('creasefit-sets',sets);renderSession()};
$('#sessionGrid').onchange=e=>{if(!e.target.matches('[data-check]'))return;const k=active+'-'+e.target.dataset.check;checks[k]??=[];checks[k][Number(e.target.dataset.set)]=e.target.checked;save('creasefit-checks',checks);progress()};
$('#reset').onclick=()=>{if(!confirm('Clear the checks for this session?'))return;for(const id of sessionData().ids)delete checks[active+'-'+id];save('creasefit-checks',checks);renderSession()};
$('#back').onclick=()=>{(active?.startsWith('single:')||active==='custom')?browse(filter):page('home')};$('#finish').onclick=()=>page('home');
