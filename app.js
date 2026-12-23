"use strict";
/* NG7 FITNESS v3 — trilingual (Arabic/English/French) Liquid Glass workout tracker. Local-first, offline, no account.
   v3 transfers NG7 main-site craft (transparent glass, still stars, tap star, cinematic entry,
   droplet logo, direct motion with no rebound) into FITNESS navy/violet identity. */
const DATA = {"exercises":[{"id":"bench_press","nameEn":"Bench Press","nameAr":"ضغط الصدر بالبار","muscleGroup":"Chest","musclesEn":"Chest, front shoulders, triceps","musclesAr":"الصدر، الكتف الأمامي، الترايسبس","equipmentEn":"Barbell and bench (or chest press machine)","equipmentAr":"بار ومقعد (أو جهاز ضغط الصدر)","instructionsEn":"1. Lie on the bench, eyes under the bar, feet flat on the floor.\n2. Grip slightly wider than shoulders, wrists straight.\n3. Unrack and lower the bar slowly to mid-chest, elbows about 45-75 degrees from your body.\n4. Press up until arms are nearly straight. Keep shoulder blades pulled back and down the whole set.","instructionsAr":"1. استلقِ على المقعد وعيناك تحت البار وقدماك ثابتتان على الأرض.\n2. أمسك البار أوسع قليلًا من الكتفين ومعصماك مستقيمان.\n3. أنزل البار ببطء إلى منتصف الصدر، والمرفقان بزاوية 45-75 درجة عن الجسم.\n4. ادفع للأعلى حتى تستقيم الذراعان تقريبًا. أبقِ لوحي الكتف للخلف وللأسفل طوال المجموعة.","mistakesEn":"Bouncing the bar on the chest, flaring elbows to 90 degrees, lifting hips off the bench, uneven grip.","mistakesAr":"ارتداد البار على الصدر، فتح المرفقين 90 درجة، رفع الورك عن المقعد، قبضة غير متساوية.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Développé couché","musclesFr":"Pectoraux, avant des épaules, triceps","equipmentFr":"Barre et banc (ou machine de développé pectoraux)","instructionsFr":"1. Allonge-toi sur le banc, les yeux sous la barre, les pieds à plat au sol.\n2. Prise un peu plus large que les épaules, poignets droits.\n3. Décroche la barre et descends-la lentement au milieu de la poitrine, coudes à environ 45-75 degrés du corps.\n4. Pousse vers le haut jusqu'à ce que les bras soient presque tendus. Garde les omoplates serrées en arrière et vers le bas pendant toute la série.","mistakesFr":"Faire rebondir la barre sur la poitrine, ouvrir les coudes à 90 degrés, décoller les hanches du banc, prise inégale.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"incline_db_press","nameEn":"Incline Dumbbell Press","nameAr":"ضغط دمبل مائل","muscleGroup":"Chest","musclesEn":"Upper chest, front shoulders, triceps","musclesAr":"الصدر العلوي، الكتف الأمامي، الترايسبس","equipmentEn":"Dumbbells and incline bench","equipmentAr":"دمبل ومقعد مائل","instructionsEn":"1. Set the bench to 30-45 degrees and sit with a dumbbell in each hand at shoulder height.\n2. Press both dumbbells up until arms are nearly straight, without clanking them together.\n3. Lower slowly until you feel a stretch in the upper chest, elbows slightly below shoulder level.","instructionsAr":"1. اضبط المقعد على 30-45 درجة واجلس ودمبل في كل يد عند مستوى الكتف.\n2. ادفع الدمبلين للأعلى حتى تستقيم الذراعان تقريبًا دون أن يتصادما.\n3. أنزلهما ببطء حتى تشعر بتمدد في الصدر العلوي، والمرفقان أسفل مستوى الكتف قليلًا.","mistakesEn":"Bench too steep (turns into shoulder press), dropping the weights too low, using momentum.","mistakesAr":"مقعد مائل أكثر من اللازم (يتحول لضغط كتف)، إنزال الأوزان أكثر من اللازم، استخدام الزخم.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Développé incliné aux haltères","musclesFr":"Haut des pectoraux, avant des épaules, triceps","equipmentFr":"Haltères et banc incliné","instructionsFr":"1. Règle le banc à 30-45 degrés et assieds-toi, un haltère dans chaque main à hauteur des épaules.\n2. Pousse les deux haltères vers le haut jusqu'à ce que les bras soient presque tendus, sans les cogner l'un contre l'autre.\n3. Descends lentement jusqu'à sentir l'étirement du haut des pectoraux, coudes légèrement sous le niveau des épaules.","mistakesFr":"Banc trop incliné (ça devient un développé épaules), descendre les charges trop bas, utiliser l'élan.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"shoulder_press","nameEn":"Shoulder Press","nameAr":"ضغط الكتف بالجهاز","muscleGroup":"Shoulders","musclesEn":"Shoulders","musclesAr":"الكتفين","equipmentEn":"Shoulder press machine","equipmentAr":"جهاز ضغط الكتف","instructionsEn":"1. Sit with your back fixed.\n2. Push the handles upward.\n3. Lower slowly to a comfortable range.","instructionsAr":"1. اجلس مع تثبيت الظهر.\n2. ادفع المقابض للأعلى.\n3. انزل ببطء إلى مدى مريح.","mistakesEn":"Arching the back to push the weight, partial reps, shrugging.","mistakesAr":"تقويس الظهر لدفع الوزن، تكرارات ناقصة، رفع الكتفين.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Développé épaules à la machine","musclesFr":"Épaules","equipmentFr":"Machine de développé épaules","instructionsFr":"1. Assieds-toi avec le dos bien calé.\n2. Pousse les poignées vers le haut.\n3. Redescends lentement jusqu'à une amplitude confortable.","mistakesFr":"Cambrer le dos pour pousser la charge, répétitions partielles, hausser les épaules.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"lateral_raises","nameEn":"Lateral Raises","nameAr":"رفع جانبي للكتف","muscleGroup":"Shoulders","musclesEn":"Side shoulders","musclesAr":"الكتف الجانبي","equipmentEn":"Light dumbbells or cable","equipmentAr":"دمبل خفيف أو كابل","instructionsEn":"1. Stand or sit tall, dumbbells by your sides, slight bend in the elbows.\n2. Raise the weights out to the sides until they reach shoulder height, leading with the elbows.\n3. Lower slowly over 2-3 seconds. Keep the movement strict and light.","instructionsAr":"1. قف أو اجلس مستقيمًا والدمبل بجانبيك مع انحناء بسيط في المرفقين.\n2. ارفع الأوزان جانبًا حتى مستوى الكتف، وقُد الحركة بالمرفقين.\n3. أنزل ببطء خلال 2-3 ثوانٍ. حافظ على حركة صارمة وخفيفة.","mistakesEn":"Swinging the body, shrugging the traps up, raising above shoulder height with heavy weight.","mistakesAr":"أرجحة الجسم، رفع عضلات الرقبة، الرفع فوق مستوى الكتف بوزن ثقيل.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Élévations latérales","musclesFr":"Côté des épaules","equipmentFr":"Haltères légers ou poulie","instructionsFr":"1. Debout ou assis bien droit, haltères le long du corps, coudes légèrement fléchis.\n2. Lève les charges sur les côtés jusqu'à hauteur des épaules, en menant avec les coudes.\n3. Descends lentement en 2-3 secondes. Garde le mouvement strict et léger.","mistakesFr":"Balancer le corps, hausser les trapèzes, monter au-dessus des épaules avec une charge lourde.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"triceps_pushdown","nameEn":"Triceps Pushdown","nameAr":"دفع الترايسبس بالكابل","muscleGroup":"Arms","musclesEn":"Triceps","musclesAr":"الترايسبس","equipmentEn":"Cable machine with rope or bar","equipmentAr":"جهاز كابل مع حبل أو بار","instructionsEn":"1. Stand in front of the cable.\n2. Fix your elbows beside your body.\n3. Push the handle down.","instructionsAr":"1. قف أمام الكابل.\n2. ثبت المرفقين بجانب الجسم.\n3. ادفع المقبض للأسفل.","mistakesEn":"Elbows drifting forward, leaning body weight into the push, partial lockout.","mistakesAr":"تقدم المرفقين للأمام، الاتكاء بوزن الجسم على الدفع، عدم إكمال الاستقامة.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Extension triceps à la poulie","musclesFr":"Triceps","equipmentFr":"Poulie avec corde ou barre","instructionsFr":"1. Tiens-toi debout face à la poulie.\n2. Garde les coudes fixes le long du corps.\n3. Pousse la poignée vers le bas.","mistakesFr":"Coudes qui avancent, s'appuyer avec le poids du corps, extension incomplète.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"lat_pulldown","nameEn":"Lat Pulldown","nameAr":"السحب العلوي للظهر","muscleGroup":"Back","musclesEn":"Back muscles (lats), biceps","musclesAr":"عضلات الظهر والبايسبس","equipmentEn":"Lat pulldown machine","equipmentAr":"جهاز السحب العلوي","instructionsEn":"1. Sit and fix your thighs under the pads.\n2. Pull the bar toward your upper chest.\n3. Return it slowly without swinging.","instructionsAr":"1. اجلس وثبت الفخذين تحت الوسادات.\n2. اسحب البار باتجاه أعلى الصدر.\n3. أعده ببطء دون التأرجح.","mistakesEn":"Pulling behind the neck, swinging the torso, using only the arms.","mistakesAr":"السحب خلف الرقبة، أرجحة الجذع، استخدام الذراعين فقط دون الظهر.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Tirage vertical","musclesFr":"Muscles du dos (grands dorsaux), biceps","equipmentFr":"Machine de tirage vertical","instructionsFr":"1. Assieds-toi et bloque tes cuisses sous les coussins.\n2. Tire la barre vers le haut de ta poitrine.\n3. Ramène-la lentement sans balancer le corps.","mistakesFr":"Tirer derrière la nuque, balancer le torse, n'utiliser que les bras.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"seated_cable_row","nameEn":"Seated Cable Row","nameAr":"التجديف بالكابل جالسًا","muscleGroup":"Back","musclesEn":"Mid-back","musclesAr":"منتصف الظهر","equipmentEn":"Seated cable row machine","equipmentAr":"جهاز تجديف الكابل","instructionsEn":"1. Sit keeping your back straight.\n2. Pull the handle toward your belly.\n3. Return your arms slowly.","instructionsAr":"1. اجلس مع المحافظة على استقامة الظهر.\n2. اسحب المقبض باتجاه البطن.\n3. أعد الذراعين ببطء.","mistakesEn":"Rounding the lower back, swinging the torso, shrugging toward the ears.","mistakesAr":"تقويس أسفل الظهر، تأرجح الجذع للأمام والخلف، رفع الكتفين نحو الأذنين.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Rowing assis à la poulie","musclesFr":"Milieu du dos","equipmentFr":"Machine de rowing assis à la poulie","instructionsFr":"1. Assieds-toi en gardant le dos droit.\n2. Tire la poignée vers ton ventre.\n3. Ramène les bras lentement.","mistakesFr":"Arrondir le bas du dos, balancer le torse, hausser les épaules vers les oreilles.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"face_pull","nameEn":"Face Pull","nameAr":"السحب للوجه بالكابل","muscleGroup":"Shoulders","musclesEn":"Rear shoulders, upper back","musclesAr":"الكتف الخلفي وأعلى الظهر","equipmentEn":"Cable with rope at face height","equipmentAr":"كابل مع حبل عند مستوى الوجه","instructionsEn":"1. Pull the rope toward your face.\n2. Open your hands keeping your shoulders set.\n3. Return the rope slowly.","instructionsAr":"1. اسحب الحبل باتجاه الوجه.\n2. افتح اليدين مع المحافظة على الكتفين.\n3. أعد الحبل ببطء.","mistakesEn":"Weight too heavy turning it into a row, elbows dropping, rushing reps.","mistakesAr":"وزن ثقيل يحوّله لتجديف، نزول المرفقين، الاستعجال في التكرارات.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Face pull à la poulie","musclesFr":"Arrière des épaules, haut du dos","equipmentFr":"Poulie avec corde à hauteur du visage","instructionsFr":"1. Tire la corde vers ton visage.\n2. Ouvre les mains en gardant les épaules placées.\n3. Ramène la corde lentement.","mistakesFr":"Charge trop lourde qui transforme le mouvement en rowing, coudes qui descendent, répétitions précipitées.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"hammer_curl","nameEn":"Hammer Curl","nameAr":"ثني ذراع بمقبض المطرقة","muscleGroup":"Arms","musclesEn":"Biceps, forearms","musclesAr":"البايسبس، الساعد","equipmentEn":"Dumbbells","equipmentAr":"دمبل","instructionsEn":"1. Hold dumbbells by your sides, palms facing each other.\n2. Curl up without rotating the wrists, elbows pinned to your sides.\n3. Lower slowly to full extension. Alternate arms or do both together.","instructionsAr":"1. أمسك الدمبل بجانبيك وراحتا اليد متقابلتان.\n2. اثنِ للأعلى دون تدوير المعصم والمرفقان ملتصقان بجانبيك.\n3. أنزل ببطء حتى الاستقامة الكاملة. بدّل بين الذراعين أو معًا.","mistakesEn":"Swinging the torso, elbows moving forward, dropping the weight quickly.","mistakesAr":"أرجحة الجذع، تقدم المرفقين، إنزال الوزن بسرعة.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Curl marteau","musclesFr":"Biceps, avant-bras","equipmentFr":"Haltères","instructionsFr":"1. Tiens les haltères le long du corps, paumes face à face.\n2. Fléchis vers le haut sans tourner les poignets, coudes collés au corps.\n3. Descends lentement jusqu'à l'extension complète. Alterne les bras ou fais les deux ensemble.","mistakesFr":"Balancer le torse, coudes qui avancent, laisser tomber la charge vite.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"biceps_curl","nameEn":"Biceps Curl","nameAr":"ثني البايسبس","muscleGroup":"Arms","musclesEn":"Biceps (front of the arm)","musclesAr":"البايسبس (أمام الذراع)","equipmentEn":"Dumbbells or cable","equipmentAr":"دمبل أو كابل","instructionsEn":"1. Stand or sit tall, dumbbells by your sides, palms facing forward.\n2. Curl the weights up, keeping elbows pinned to your sides.\n3. Squeeze at the top, then lower slowly over 2-3 seconds.","instructionsAr":"1. قف أو اجلس مستقيمًا والدمبل بجانبيك وراحتا اليد للأمام.\n2. اثنِ الأوزان للأعلى مع إبقاء المرفقين ملتصقين بجانبيك.\n3. اعصر في الأعلى ثم أنزل ببطء خلال 2-3 ثوانٍ.","mistakesEn":"Using body swing, half reps at the bottom, wrists bending back.","mistakesAr":"استخدام أرجحة الجسم، تكرارات ناقصة في الأسفل، ثني المعصم للخلف.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Curl biceps","musclesFr":"Biceps (avant du bras)","equipmentFr":"Haltères ou poulie","instructionsFr":"1. Debout ou assis bien droit, haltères le long du corps, paumes vers l'avant.\n2. Fléchis les charges vers le haut, coudes collés au corps.\n3. Serre en haut, puis descends lentement en 2-3 secondes.","mistakesFr":"Utiliser le balancement du corps, demi-répétitions en bas, poignets qui se plient en arrière.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"triceps_extension","nameEn":"Triceps Extension","nameAr":"تمديد الترايسبس","muscleGroup":"Arms","musclesEn":"Triceps (back of the arm)","musclesAr":"الترايسبس (خلف الذراع)","equipmentEn":"Cable or dumbbell","equipmentAr":"كابل أو دمبل","instructionsEn":"1. Hold the cable or dumbbell with elbows close to your head or sides, forearms folded.\n2. Extend the forearms until arms are straight, moving only at the elbow.\n3. Return slowly to the folded position without letting elbows flare wide.","instructionsAr":"1. أمسك الكابل أو الدمبل والمرفقان قريبان من الرأس أو الجانبين والساعدان مثنيان.\n2. مدّ الساعدين حتى تستقيم الذراعان، والحركة من المرفق فقط.\n3. عد ببطء إلى وضع الثني دون فتح المرفقين واسعًا.","mistakesEn":"Elbows flaring out, using shoulder movement, weight too heavy to control.","mistakesAr":"فتح المرفقين للخارج، استخدام حركة الكتف، وزن أثقل من التحكم.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Extension triceps","musclesFr":"Triceps (arrière du bras)","equipmentFr":"Poulie ou haltère","instructionsFr":"1. Tiens la poulie ou l'haltère, coudes près de la tête ou du corps, avant-bras fléchis.\n2. Tends les avant-bras jusqu'à ce que les bras soient droits, en bougeant seulement au coude.\n3. Reviens lentement en position fléchie sans laisser les coudes s'écarter.","mistakesFr":"Coudes qui s'écartent, utiliser le mouvement de l'épaule, charge trop lourde à contrôler.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"incline_chest_press","nameEn":"Incline Chest Press","nameAr":"ضغط الصدر المائل بالجهاز","muscleGroup":"Chest","musclesEn":"Upper chest, front shoulders","musclesAr":"الصدر العلوي والكتف الأمامي","equipmentEn":"Incline chest press machine","equipmentAr":"جهاز ضغط الصدر المائل","instructionsEn":"1. Use the incline machine.\n2. Push the handles forward.\n3. Return slowly.","instructionsAr":"1. استخدم الجهاز المائل.\n2. ادفع المقابض للأمام.\n3. ارجع ببطء.","mistakesEn":"Seat badly adjusted, locking elbows hard, bouncing at the bottom.","mistakesAr":"ضبط المقعد بشكل خاطئ، قفل المرفقين بقوة، الارتداد في الأسفل.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Développé incliné à la machine","musclesFr":"Haut des pectoraux, avant des épaules","equipmentFr":"Machine de développé incliné","instructionsFr":"1. Utilise la machine inclinée.\n2. Pousse les poignées vers l'avant.\n3. Reviens lentement.","mistakesFr":"Siège mal réglé, verrouiller les coudes brutalement, rebondir en bas.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"chest_supported_row","nameEn":"Chest Supported Row","nameAr":"تجديف مدعوم بالصدر","muscleGroup":"Back","musclesEn":"Mid back, lats, rear shoulders","musclesAr":"منتصف الظهر، الظهر العريض، الكتف الخلفي","equipmentEn":"Chest supported row machine or incline bench with dumbbells","equipmentAr":"جهاز تجديف مدعوم أو مقعد مائل مع دمبل","instructionsEn":"1. Lie chest-down on the pad, arms hanging with the handles or dumbbells.\n2. Row up driving elbows back, squeezing shoulder blades together.\n3. Lower slowly to a full stretch. The pad supports your chest so your lower back stays out of it.","instructionsAr":"1. استلقِ بصدرك على الوسادة والذراعان متدليتان مع المقابض أو الدمبل.\n2. اسحب للأعلى مع دفع المرفقين للخلف وعصر لوحي الكتف.\n3. أنزل ببطء حتى التمدد الكامل. الوسادة تدعم صدرك فلا يشارك أسفل الظهر.","mistakesEn":"Lifting chest off the pad, shrugging, using momentum at the start.","mistakesAr":"رفع الصدر عن الوسادة، رفع الكتفين، استخدام الزخم في البداية.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Rowing poitrine appuyée","musclesFr":"Milieu du dos, grand dorsal, arrière des épaules","equipmentFr":"Machine de rowing poitrine appuyée ou banc incliné avec haltères","instructionsFr":"1. Allonge-toi poitrine contre le coussin, bras pendants avec les poignées ou les haltères.\n2. Tire vers le haut en amenant les coudes en arrière, en serrant les omoplates.\n3. Descends lentement jusqu'à l'étirement complet. Le coussin soutient ta poitrine, donc ton bas du dos reste hors du mouvement.","mistakesFr":"Décoller la poitrine du coussin, hausser les épaules, utiliser l'élan au départ.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"squat","nameEn":"Squat","nameAr":"سكوات","muscleGroup":"Legs","musclesEn":"Quadriceps, glutes, hamstrings","musclesAr":"الفخذ الأمامي، المؤخرة، الفخذ الخلفي","equipmentEn":"Barbell, dumbbell, or bodyweight","equipmentAr":"بار أو دمبل أو وزن الجسم","instructionsEn":"1. Feet shoulder-width, toes slightly out, chest up.\n2. Sit hips down and back as if into a chair, knees tracking over toes.\n3. Go as deep as you can with heels down and back flat, then drive through the whole foot to stand.","instructionsAr":"1. القدمان بعرض الكتفين وأصابع القدم للخارج قليلًا والصدر مرفوع.\n2. أنزل الورك للأسفل والخلف كأنك تجلس على كرسي، والركبتان باتجاه أصابع القدم.\n3. انزل بقدر ما تستطيع مع بقاء الكعبين على الأرض والظهر مستقيمًا، ثم ادفع بكامل القدم للوقوف.","mistakesEn":"Knees caving inward, heels lifting, rounding the lower back at the bottom.","mistakesAr":"دخول الركبتين للداخل، رفع الكعبين، تقويس أسفل الظهر في الأسفل.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Squat","musclesFr":"Quadriceps, fessiers, ischio-jambiers","equipmentFr":"Barre, haltère ou poids du corps","instructionsFr":"1. Pieds largeur des épaules, pointes légèrement vers l'extérieur, poitrine sortie.\n2. Assieds les hanches vers le bas et l'arrière comme sur une chaise, genoux dans l'axe des pointes de pieds.\n3. Descends aussi bas que tu peux talons au sol et dos plat, puis pousse dans tout le pied pour te relever.","mistakesFr":"Genoux qui rentrent vers l'intérieur, talons qui se décollent, bas du dos qui s'arrondit en bas.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"leg_press","nameEn":"Leg Press","nameAr":"ضغط الرجلين بالجهاز","muscleGroup":"Legs","musclesEn":"Thighs, glutes","musclesAr":"الفخذ والأرداف","equipmentEn":"Leg press machine","equipmentAr":"جهاز ضغط الرجلين","instructionsEn":"1. Place your feet on the platform.\n2. Push the platform without locking your knees.\n3. Return slowly keeping your pelvis stable.","instructionsAr":"1. ضع القدمين على المنصة.\n2. ادفع المنصة دون قفل الركبتين.\n3. ارجع ببطء مع المحافظة على استقرار الحوض.","mistakesEn":"Lower back curling off the pad, knees caving in, locking knees hard.","mistakesAr":"انحناء أسفل الظهر عن الوسادة، دخول الركبتين، قفل الركبتين بعنف.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Presse à cuisses","musclesFr":"Cuisses, fessiers","equipmentFr":"Machine de presse à cuisses","instructionsFr":"1. Place tes pieds sur la plateforme.\n2. Pousse la plateforme sans verrouiller les genoux.\n3. Reviens lentement en gardant le bassin stable.","mistakesFr":"Bas du dos qui se décolle du dossier, genoux qui rentrent, verrouillage brutal des genoux.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"reps"},{"id":"leg_curl","nameEn":"Leg Curl","nameAr":"ثني الرجل الخلفي","muscleGroup":"Legs","musclesEn":"Hamstrings (back of thigh)","musclesAr":"الفخذ الخلفي","equipmentEn":"Leg curl machine","equipmentAr":"جهاز ثني الرجل","instructionsEn":"1. Adjust the pad just above your heels, hips pressed into the bench or seat.\n2. Curl the pad toward your glutes as far as comfortable.\n3. Lower slowly over 2-3 seconds without letting the weight slam.","instructionsAr":"1. اضبط الوسادة فوق الكعبين مباشرة والورك مضغوط على المقعد.\n2. اثنِ الوسادة نحو المؤخرة بقدر ما هو مريح.\n3. أنزل ببطء خلال 2-3 ثوانٍ دون ترك الوزن يسقط.","mistakesEn":"Hips lifting to cheat, partial range, dropping the weight fast.","mistakesAr":"رفع الورك للغش، مدى ناقص، إنزال الوزن بسرعة.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Leg curl","musclesFr":"Ischio-jambiers (arrière de la cuisse)","equipmentFr":"Machine de leg curl","instructionsFr":"1. Règle le coussin juste au-dessus des talons, hanches pressées contre le banc ou le siège.\n2. Fléchis le coussin vers tes fessiers aussi loin que c'est confortable.\n3. Descends lentement en 2-3 secondes sans laisser la charge claquer.","mistakesFr":"Hanches qui se soulèvent pour tricher, amplitude partielle, laisser tomber la charge vite.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"calf_raises","nameEn":"Calf Raises","nameAr":"رفع السمانة","muscleGroup":"Legs","musclesEn":"Calves, ankle tendons","musclesAr":"السمانة، أوتار الكاحل","equipmentEn":"Calf machine, leg press, or step","equipmentAr":"جهاز سمانة أو ضغط رجلين أو درجة","instructionsEn":"1. Place the balls of your feet on the edge, heels free.\n2. Rise onto your toes as high as possible, pause at the top.\n3. Lower slowly below parallel for a stretch. Slow tempo builds tendon capacity.","instructionsAr":"1. ضع مقدمة القدمين على الحافة والكعبان حران.\n2. اصعد على أصابع قدميك لأعلى ما يمكن وتوقف في الأعلى.\n3. أنزل ببطء أسفل المستوى للتمدد. الإيقاع البطيء يبني قدرة الأوتار.","mistakesEn":"Bouncing quickly, bending knees to help, partial range.","mistakesAr":"الارتداد بسرعة، ثني الركبتين للمساعدة، مدى ناقص.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Extensions des mollets","musclesFr":"Mollets, tendons de la cheville","equipmentFr":"Machine à mollets, presse à cuisses ou marche","instructionsFr":"1. Place l'avant des pieds sur le bord, talons libres.\n2. Monte sur la pointe des pieds aussi haut que possible, marque une pause en haut.\n3. Descends lentement sous le parallèle pour l'étirement. Un tempo lent construit la capacité des tendons.","mistakesFr":"Rebondir vite, plier les genoux pour aider, amplitude partielle.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"wall_sit","nameEn":"Wall Sit","nameAr":"جلوس على الحائط","muscleGroup":"Legs","musclesEn":"Quadriceps, knee tendons","musclesAr":"الفخذ الأمامي، أوتار الركبة","equipmentEn":"Wall","equipmentAr":"حائط","instructionsEn":"1. Back flat against a wall, feet about two steps out.\n2. Slide down until thighs are near parallel to the floor, knees over ankles.\n3. Hold the position breathing steadily for the target time.","instructionsAr":"1. الظهر مستوٍ على الحائط والقدمان على بعد خطوتين تقريبًا.\n2. انزلق للأسفل حتى يصبح الفخذان موازيين للأرض تقريبًا والركبتان فوق الكاحلين.\n3. اثبت في الوضع وتنفس بثبات للوقت المطلوب.","mistakesEn":"Knees past toes with pain, holding breath, sliding too deep too soon.","mistakesAr":"تجاوز الركبتين لأصابع القدم مع ألم، حبس النفس، النزول العميق بسرعة.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Chaise contre le mur","musclesFr":"Quadriceps, tendons du genou","equipmentFr":"Mur","instructionsFr":"1. Dos plat contre un mur, pieds à environ deux pas du mur.\n2. Glisse vers le bas jusqu'à ce que les cuisses soient presque parallèles au sol, genoux au-dessus des chevilles.\n3. Tiens la position en respirant calmement pendant le temps visé.","mistakesFr":"Genoux au-delà des pointes avec douleur, retenir son souffle, descendre trop bas trop tôt.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"wrist_curls","nameEn":"Wrist Curls","nameAr":"ثني المعصم","muscleGroup":"Forearms","musclesEn":"Wrist flexors, forearm","musclesAr":"عضلات ثني المعصم، الساعد","equipmentEn":"Light dumbbell or cable","equipmentAr":"دمبل خفيف أو كابل","instructionsEn":"1. Rest forearms on a bench or thighs, wrists free, palms up, light weight.\n2. Curl the weight up using only the wrists.\n3. Lower slowly to a gentle stretch. Keep it light and pain-free.","instructionsAr":"1. أرح الساعدين على مقعد أو الفخذين والمعصمان حران وراحتا اليد للأعلى ووزن خفيف.\n2. اثنِ الوزن للأعلى باستخدام المعصمين فقط.\n3. أنزل ببطء حتى تمدد لطيف. حافظ على وزن خفيف وبدون ألم.","mistakesEn":"Moving the whole forearm, weight too heavy, rushing.","mistakesAr":"تحريك الساعد كاملًا، وزن ثقيل أكثر من اللازم، الاستعجال.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Flexions des poignets","musclesFr":"Fléchisseurs du poignet, avant-bras","equipmentFr":"Haltère léger ou poulie","instructionsFr":"1. Pose les avant-bras sur un banc ou les cuisses, poignets libres, paumes vers le haut, charge légère.\n2. Fléchis la charge vers le haut en utilisant seulement les poignets.\n3. Descends lentement jusqu'à un léger étirement. Garde ça léger et sans douleur.","mistakesFr":"Bouger tout l'avant-bras, charge trop lourde, précipiter.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"wrist_extension","nameEn":"Wrist Extension","nameAr":"تمديد المعصم","muscleGroup":"Forearms","musclesEn":"Wrist extensors, forearm","musclesAr":"عضلات تمديد المعصم، الساعد","equipmentEn":"Very light dumbbell or cable","equipmentAr":"دمبل خفيف جدًا أو كابل","instructionsEn":"1. Rest forearms on a bench or thighs, wrists free, palms down, very light weight.\n2. Lift the back of the hand up using only the wrists.\n3. Lower slowly. Extensors are weaker than flexors, so use less weight than wrist curls.","instructionsAr":"1. أرح الساعدين على مقعد أو الفخذين والمعصمان حران وراحتا اليد للأسفل ووزن خفيف جدًا.\n2. ارفع ظهر اليد للأعلى باستخدام المعصمين فقط.\n3. أنزل ببطء. عضلات التمديد أضعف من الثني، فاستخدم وزنًا أقل من ثني المعصم.","mistakesEn":"Using the same weight as wrist curls, swinging, pain in the elbow.","mistakesAr":"استخدام نفس وزن ثني المعصم، الأرجحة، ألم في المرفق.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Extensions des poignets","musclesFr":"Extenseurs du poignet, avant-bras","equipmentFr":"Haltère très léger ou poulie","instructionsFr":"1. Pose les avant-bras sur un banc ou les cuisses, poignets libres, paumes vers le bas, charge très légère.\n2. Lève le dos de la main vers le haut en utilisant seulement les poignets.\n3. Descends lentement. Les extenseurs sont plus faibles que les fléchisseurs, donc mets moins lourd qu'aux flexions des poignets.","mistakesFr":"Utiliser la même charge qu'aux flexions des poignets, balancer, douleur au coude.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"pronation_supination","nameEn":"Forearm Pronation / Supination","nameAr":"تدوير الساعد","muscleGroup":"Forearms","musclesEn":"Forearm rotators, grip","musclesAr":"عضلات تدوير الساعد، القبضة","equipmentEn":"Light dumbbell held at one end, or hammer","equipmentAr":"دمبل خفيف ممسوك من طرفه أو مطرقة","instructionsEn":"1. Elbow bent 90 degrees and pinned to your side, holding a light dumbbell by one end.\n2. Slowly rotate the forearm so the palm turns down, then up, through a comfortable range.\n3. Move slowly both ways; the long lever makes light weight feel heavy.","instructionsAr":"1. المرفق مثني 90 درجة وملتصق بجانبك وأمسك دمبل خفيفًا من طرفه.\n2. دوّر الساعد ببطء حتى تنقلب راحة اليد للأسفل ثم للأعلى ضمن مدى مريح.\n3. تحرك ببطء في الاتجاهين؛ الذراع الطويلة تجعل الوزن الخفيف ثقيلًا.","mistakesEn":"Elbow drifting away from the body, rotating the shoulder instead, weight too heavy.","mistakesAr":"ابتعاد المرفق عن الجسم، تدوير الكتف بدل الساعد، وزن ثقيل أكثر من اللازم.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Pronation / supination de l'avant-bras","musclesFr":"Rotateurs de l'avant-bras, grip","equipmentFr":"Haltère léger tenu par un bout, ou marteau","instructionsFr":"1. Coude fléchi à 90 degrés et collé au corps, en tenant un haltère léger par un bout.\n2. Tourne lentement l'avant-bras pour que la paume regarde vers le bas, puis vers le haut, dans une amplitude confortable.\n3. Bouge lentement dans les deux sens ; le long levier rend une charge légère lourde.","mistakesFr":"Coude qui s'éloigne du corps, tourner l'épaule à la place, charge trop lourde.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"farmers_carry","nameEn":"Farmer's Carry","nameAr":"حمل المزارع بالدمبل","muscleGroup":"Forearms","musclesEn":"Grip, forearms, core","musclesAr":"القبضة والساعد والجذع","equipmentEn":"Two dumbbells","equipmentAr":"دمبلان","instructionsEn":"1. Hold two suitable dumbbells.\n2. Walk with steady steps.\n3. Keep an upright posture.","instructionsAr":"1. أمسك دمبلين مناسبين.\n2. امشِ بخطوات ثابتة.\n3. حافظ على وضعية مستقيمة.","mistakesEn":"Rounding the back when lifting, shrugging to the ears, leaning to one side.","mistakesAr":"تقويس الظهر عند الرفع، رفع الكتفين للأذنين، الميل لجهة واحدة.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Marche du fermier aux haltères","musclesFr":"Prise, avant-bras, tronc","equipmentFr":"Deux haltères","instructionsFr":"1. Tiens deux haltères adaptés.\n2. Marche avec des pas stables.\n3. Garde une posture droite.","mistakesFr":"Arrondir le dos en soulevant, hausser les épaules aux oreilles, pencher d'un côté.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster.","mode":"duration"},{"id":"light_walking","nameEn":"Light Walking","nameAr":"مشي خفيف","muscleGroup":"Cardio","musclesEn":"Whole body recovery, circulation","musclesAr":"استشفاء الجسم كاملًا، الدورة الدموية","equipmentEn":"Treadmill or outdoors","equipmentAr":"جهاز مشي أو في الخارج","instructionsEn":"Walk at an easy pace where you can talk comfortably for 15-20 minutes. This is recovery, not a workout: it helps blood flow without adding fatigue.","instructionsAr":"امشِ بإيقاع سهل تستطيع معه الكلام براحة لمدة 15-20 دقيقة. هذا استشفاء وليس تمرينًا: يساعد على تدفق الدم دون إضافة تعب.","mistakesEn":"Turning recovery into a hard session, skipping it completely every week.","mistakesAr":"تحويل الاستشفاء إلى جلسة قوية، تخطيه تمامًا كل أسبوع.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Marche légère","musclesFr":"Récupération de tout le corps, circulation","equipmentFr":"Tapis de course ou extérieur","instructionsFr":"Marche à un rythme facile où tu peux parler confortablement pendant 15-20 minutes. C'est de la récupération, pas une séance : ça aide la circulation sans ajouter de fatigue.","mistakesFr":"Transformer la récupération en séance dure, la sauter complètement chaque semaine.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"shoulder_mobility","nameEn":"Gentle Shoulder Mobility","nameAr":"مرونة كتف لطيفة","muscleGroup":"Mobility","musclesEn":"Shoulders, upper back","musclesAr":"الكتف، أعلى الظهر","equipmentEn":"None, or light band","equipmentAr":"بدون أدوات أو شريط خفيف","instructionsEn":"Slow arm circles, cross-body stretches and gentle rotations through a pain-free range for 2-3 minutes. Keep everything easy; this is mobility, not strength work.","instructionsAr":"دوائر ذراع بطيئة وتمددات عبر الجسم ودورانات لطيفة ضمن مدى بدون ألم لمدة 2-3 دقائق. اجعل كل شيء سهلًا؛ هذه مرونة وليست قوة.","mistakesEn":"Forcing range with pain, bouncing stretches, heavy band resistance.","mistakesAr":"فرض المدى مع ألم، تمدد بالارتداد، مقاومة شريط ثقيلة.","safetyEn":"Warm up first. Use a weight you control with clean form and stop 1-2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بحركة نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","isTendon":false,"isCustom":false,"favorite":false,"nameFr":"Mobilité douce des épaules","musclesFr":"Épaules, haut du dos","equipmentFr":"Aucun, ou élastique léger","instructionsFr":"Cercles de bras lents, étirements bras croisé devant la poitrine et rotations douces dans une amplitude sans douleur pendant 2-3 minutes. Garde tout facile ; c'est de la mobilité, pas de la force.","mistakesFr":"Forcer l'amplitude avec douleur, étirements en rebond, résistance d'élastique lourde.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"wrist_mobility","nameEn":"Gentle Wrist Mobility","nameAr":"مرونة معصم لطيفة","muscleGroup":"Mobility","musclesEn":"Wrists, forearms","musclesAr":"المعصم، الساعد","equipmentEn":"None","equipmentAr":"بدون أدوات","instructionsEn":"Slow wrist circles, gentle flexion and extension stretches, and finger spreads for 2-3 minutes, all pain-free. Prepares wrists for pressing and grip work.","instructionsAr":"دوائر معصم بطيئة وتمددات ثني وتمديد لطيفة وفتح الأصابع لمدة 2-3 دقائق، كلها بدون ألم. تجهز المعصمين للضغط وعمل القبضة.","mistakesEn":"Forcing painful angles, loading bodyweight on cold wrists.","mistakesAr":"فرض زوايا مؤلمة، تحميل وزن الجسم على معصمين باردين.","safetyEn":"Tendons adapt more slowly than muscles. Progress resistance very gradually, keep the movement slow and controlled, and never train through tendon or joint pain. Rest at least 48 hours before loading the same tendon hard again.","safetyAr":"الأوتار تتكيف ببطء أكبر من العضلات. زد المقاومة تدريجيًا جدًا، وحافظ على حركة بطيئة ومتحكم بها، ولا تتمرن أبدًا رغم ألم الوتر أو المفصل. ارتاح 48 ساعة على الأقل قبل تحميل نفس الوتر بقوة من جديد.","isTendon":true,"isCustom":false,"favorite":false,"nameFr":"Mobilité douce des poignets","musclesFr":"Poignets, avant-bras","equipmentFr":"Aucun","instructionsFr":"Cercles de poignets lents, étirements doux en flexion et extension, et écartements des doigts pendant 2-3 minutes, le tout sans douleur. Prépare les poignets aux poussées et au travail de grip.","mistakesFr":"Forcer des angles douloureux, charger le poids du corps sur des poignets froids.","safetyFr":"Les tendons s'adaptent plus lentement que les muscles. Progresse la résistance très graduellement, garde un mouvement lent et contrôlé, et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Repose-toi au moins 48 heures avant de charger fort le même tendon."},{"id":"chest_press","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Chest","mode":"reps","nameEn":"Chest Press","nameAr":"ضغط الصدر بالجهاز","nameFr":"Développé pectoraux à la machine","musclesEn":"Chest, front shoulders, triceps","musclesAr":"الصدر والكتف الأمامي والترايسبس","musclesFr":"Pectoraux, avant des épaules, triceps","equipmentEn":"Chest press machine (Fitness Park)","equipmentAr":"جهاز ضغط الصدر (Fitness Park)","equipmentFr":"Machine de développé pectoraux (Fitness Park)","instructionsEn":"1. Sit with your back fixed against the machine pad.\n2. Grip the handles and push forward.\n3. Return the handles slowly.","instructionsAr":"1. اجلس مع تثبيت الظهر على مسند الجهاز.\n2. أمسك المقابض وادفع للأمام.\n3. أعد المقابض ببطء.","instructionsFr":"1. Assieds-toi avec le dos bien calé contre le dossier de la machine.\n2. Saisis les poignées et pousse vers l'avant.\n3. Ramène les poignées lentement.","mistakesEn":"Bouncing the handles, shrugging the shoulders, locking the elbows hard.","mistakesAr":"ارتداد المقابض، رفع الكتفين نحو الأذنين، قفل المرفقين بقوة.","mistakesFr":"Faire rebondir les poignées, hausser les épaules, verrouiller les coudes brutalement.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"biceps_curl_machine","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Arms","mode":"reps","nameEn":"Biceps Curl Machine","nameAr":"ثني البايسبس بالجهاز","nameFr":"Curl biceps à la machine","musclesEn":"Biceps","musclesAr":"البايسبس","musclesFr":"Biceps","equipmentEn":"Biceps curl machine","equipmentAr":"جهاز ثني البايسبس","equipmentFr":"Machine à curl biceps","instructionsEn":"1. Fix your arms on the machine pad.\n2. Bend your elbows to lift the handle.\n3. Lower slowly.","instructionsAr":"1. ثبت الذراعين على مسند الجهاز.\n2. اثنِ المرفقين لرفع المقبض.\n3. انزل ببطء.","instructionsFr":"1. Pose tes bras sur le coussin de la machine.\n2. Fléchis les coudes pour soulever la poignée.\n3. Redescends lentement.","mistakesEn":"Lifting the elbows off the pad, swinging, dropping the weight fast.","mistakesAr":"رفع المرفقين عن المسند، التأرجح، إنزال الوزن بسرعة.","mistakesFr":"Décoller les coudes du coussin, balancer le corps, laisser tomber la charge.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"seated_leg_curl","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Seated Leg Curl","nameAr":"ثني الرجل جالسًا بالجهاز","nameFr":"Leg curl assis","musclesEn":"Hamstrings (back of thigh)","musclesAr":"الفخذ الخلفي","musclesFr":"Ischio-jambiers (arrière de la cuisse)","equipmentEn":"Seated leg curl machine","equipmentAr":"جهاز ثني الرجل جالسًا","equipmentFr":"Machine de leg curl assis","instructionsEn":"1. Adjust the pads on the machine.\n2. Bend your knees against the resistance.\n3. Return them slowly.","instructionsAr":"1. اضبط الوسادات على الجهاز.\n2. اثنِ الركبتين ضد المقاومة.\n3. أعدهما ببطء.","instructionsFr":"1. Règle les coussins de la machine.\n2. Fléchis les genoux contre la résistance.\n3. Ramène-les lentement.","mistakesEn":"Lifting the hips to cheat, partial range, letting the weight drop.","mistakesAr":"رفع الورك للغش، مدى ناقص، ترك الوزن يسقط.","mistakesFr":"Soulever les hanches pour tricher, amplitude partielle, laisser tomber la charge.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"leg_extension","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Leg Extension","nameAr":"مد الرجل بالجهاز","nameFr":"Leg extension","musclesEn":"Quadriceps (front of thigh)","musclesAr":"الفخذ الأمامي","musclesFr":"Quadriceps (avant de la cuisse)","equipmentEn":"Leg extension machine","equipmentAr":"جهاز مد الرجل","equipmentFr":"Machine de leg extension","instructionsEn":"1. Sit and fix your back.\n2. Lift the machine pad by extending your knees.\n3. Lower slowly.","instructionsAr":"1. اجلس وثبت الظهر.\n2. ارفع وسادة الجهاز بمد الركبتين.\n3. انزل ببطء.","instructionsFr":"1. Assieds-toi avec le dos bien calé.\n2. Soulève le coussin en tendant les genoux.\n3. Redescends lentement.","mistakesEn":"Kicking the weight up, lifting the hips, dropping the pad fast.","mistakesAr":"ركل الوزن للأعلى، رفع الورك، إنزال الوسادة بسرعة.","mistakesFr":"Donner un coup de pied pour soulever la charge, décoller les hanches, laisser tomber le coussin.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"romanian_deadlift","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Romanian Deadlift","nameAr":"الرفعة الرومانية بالدمبل","nameFr":"Soulevé de terre roumain aux haltères","musclesEn":"Hamstrings, glutes","musclesAr":"الفخذ الخلفي والأرداف","musclesFr":"Ischio-jambiers, fessiers","equipmentEn":"Two dumbbells","equipmentAr":"دمبلان","equipmentFr":"Deux haltères","instructionsEn":"1. Hold two dumbbells in front of your thighs.\n2. Push your hips back.\n3. Keep your back neutral and knees slightly bent.\n4. Return to standing with control.\n5. Learn the technique with a light weight first.","instructionsAr":"1. أمسك دمبلين أمام الفخذين.\n2. ادفع الوركين للخلف.\n3. حافظ على الظهر محايداً والركبتين مثنيتين قليلاً.\n4. عد إلى الوقوف بتحكم.\n5. يجب تعلم التقنية بوزن خفيف أولاً.","instructionsFr":"1. Tiens deux haltères devant tes cuisses.\n2. Pousse les hanches vers l'arrière.\n3. Garde le dos neutre et les genoux légèrement fléchis.\n4. Reviens debout avec contrôle.\n5. Apprends d'abord la technique avec une charge légère.","mistakesEn":"Rounding the back, bending the knees like a squat, dumbbells drifting away from the legs.","mistakesAr":"تقويس الظهر، ثني الركبتين مثل القرفصاء، ابتعاد الدمبلين عن الرجلين.","mistakesFr":"Arrondir le dos, fléchir les genoux comme un squat, haltères qui s'éloignent des jambes.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"standing_calf_raise","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Standing Calf Raise","nameAr":"رفع السمانة واقفًا","nameFr":"Extension des mollets debout","musclesEn":"Calves","musclesAr":"عضلات السمانة","musclesFr":"Mollets","equipmentEn":"Standing calf machine","equipmentAr":"جهاز السمانة واقفًا","equipmentFr":"Machine à mollets debout","instructionsEn":"1. Stand on the calf machine.\n2. Raise your heels.\n3. Lower slowly.","instructionsAr":"1. قف على جهاز السمانة.\n2. ارفع الكعبين.\n3. انزل ببطء.","instructionsFr":"1. Tiens-toi sur la machine à mollets.\n2. Soulève les talons.\n3. Redescends lentement.","mistakesEn":"Bouncing fast, bending the knees to help, partial range.","mistakesAr":"الارتداد بسرعة، ثني الركبتين للمساعدة، مدى ناقص.","mistakesFr":"Rebondir vite, fléchir les genoux pour aider, amplitude partielle.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"hip_abduction","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Hip Abduction","nameAr":"فتح الورك بالجهاز","nameFr":"Abduction de hanche à la machine","musclesEn":"Side hip muscles (gluteus medius)","musclesAr":"عضلات الورك الجانبية","musclesFr":"Muscles latéraux de la hanche (moyen fessier)","equipmentEn":"Hip abduction machine","equipmentAr":"جهاز فتح الورك","equipmentFr":"Machine d'abduction de hanche","instructionsEn":"1. Sit on the machine.\n2. Open your knees against the resistance.\n3. Return them slowly.","instructionsAr":"1. اجلس على الجهاز.\n2. افتح الركبتين ضد المقاومة.\n3. أعدهما ببطء.","instructionsFr":"1. Assieds-toi sur la machine.\n2. Ouvre les genoux contre la résistance.\n3. Ramène-les lentement.","mistakesEn":"Leaning the torso to cheat, using momentum, slamming the pads back.","mistakesAr":"ميل الجذع للغش، استخدام الزخم، إرجاع الوسادات بعنف.","mistakesFr":"Pencher le torse pour tricher, utiliser l'élan, claquer les coussins au retour.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"stationary_bike","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Cardio","mode":"duration","nameEn":"Stationary Bike","nameAr":"الدراجة الثابتة","nameFr":"Vélo stationnaire","musclesEn":"Legs, heart and lungs (light endurance)","musclesAr":"الرجلان والقلب والرئتان (تحمل خفيف)","musclesFr":"Jambes, cœur et poumons (endurance légère)","equipmentEn":"Stationary bike (cardio machine)","equipmentAr":"دراجة ثابتة (جهاز كارديو)","equipmentFr":"Vélo stationnaire (machine cardio)","instructionsEn":"1. Adjust the seat properly.\n2. Use light resistance.\n3. Keep a comfortable speed.\n4. Goal: activate circulation and light endurance.","instructionsAr":"1. اضبط المقعد بشكل مناسب.\n2. استخدم مقاومة خفيفة.\n3. حافظ على سرعة مريحة.\n4. الهدف تنشيط الدورة الدموية والتحمل الخفيف.","instructionsFr":"1. Règle correctement la selle.\n2. Utilise une résistance légère.\n3. Garde une vitesse confortable.\n4. Objectif : activer la circulation et l'endurance légère.","mistakesEn":"Seat too low, resistance too heavy for recovery, gripping the handles hard.","mistakesAr":"مقعد منخفض أكثر من اللازم، مقاومة ثقيلة على يوم الاستشفاء، شد المقابض بقوة.","mistakesFr":"Selle trop basse, résistance trop lourde pour la récupération, serrer fort les poignées.","safetyEn":"Keep this light and easy. Stop if you feel joint pain; if you are tired or a joint hurts, do only the easy bike or rest.","safetyAr":"حافظ على خفة وسهولة هذا التمرين. توقف إذا شعرت بألم في المفصل؛ وإذا شعرت بالتعب أو ألم المفاصل، اكتفِ بالدراجة الخفيفة أو الراحة.","safetyFr":"Garde cet exercice léger et facile. Arrête si tu ressens une douleur articulaire ; si tu es fatigué ou qu'une articulation fait mal, fais seulement le vélo facile ou repose-toi."},{"id":"reverse_pec_deck","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Shoulders","mode":"reps","nameEn":"Reverse Pec Deck","nameAr":"الفراشة العكسية (الكتف الخلفي)","nameFr":"Pec deck inversé (arrière d'épaules)","musclesEn":"Rear shoulders, upper back","musclesAr":"الكتف الخلفي وأعلى الظهر","musclesFr":"Arrière des épaules, haut du dos","equipmentEn":"Reverse pec deck machine","equipmentAr":"جهاز الفراشة العكسية","equipmentFr":"Machine pec deck inversé","instructionsEn":"1. Sit and grip the handles.\n2. Open your arms backward.\n3. Return them slowly.","instructionsAr":"1. اجلس وامسك المقابض.\n2. افتح الذراعين للخلف.\n3. أعدهما ببطء.","instructionsFr":"1. Assieds-toi et saisis les poignées.\n2. Ouvre les bras vers l'arrière.\n3. Ramène-les lentement.","mistakesEn":"Shrugging, bending the elbows a lot, using momentum.","mistakesAr":"رفع الكتفين، ثني المرفقين كثيرًا، استخدام الزخم.","mistakesFr":"Hausser les épaules, trop fléchir les coudes, utiliser l'élan.","safetyEn":"Keep this light and easy. Stop if you feel joint pain; if you are tired or a joint hurts, do only the easy bike or rest.","safetyAr":"حافظ على خفة وسهولة هذا التمرين. توقف إذا شعرت بألم في المفصل؛ وإذا شعرت بالتعب أو ألم المفاصل، اكتفِ بالدراجة الخفيفة أو الراحة.","safetyFr":"Garde cet exercice léger et facile. Arrête si tu ressens une douleur articulaire ; si tu es fatigué ou qu'une articulation fait mal, fais seulement le vélo facile ou repose-toi."},{"id":"cable_external_rotation","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Shoulders","mode":"side","nameEn":"Cable External Rotation","nameAr":"التدوير الخارجي للكتف بالكابل","nameFr":"Rotation externe de l'épaule à la poulie","musclesEn":"Shoulder external rotators (rotator cuff)","musclesAr":"العضلات المدورة الخارجية للكتف","musclesFr":"Rotateurs externes de l'épaule (coiffe des rotateurs)","equipmentEn":"Cable machine, very light weight","equipmentAr":"جهاز كابل بوزن خفيف جدًا","equipmentFr":"Poulie, charge très légère","instructionsEn":"1. Use very light resistance.\n2. Fix your elbow beside your body.\n3. Rotate your forearm outward.","instructionsAr":"1. استخدم مقاومة خفيفة جدًا.\n2. ثبت المرفق بجانب الجسم.\n3. أدر الساعد للخارج.","instructionsFr":"1. Utilise une résistance très légère.\n2. Garde le coude fixe le long du corps.\n3. Tourne l'avant-bras vers l'extérieur.","mistakesEn":"Elbow drifting away from the body, rotating the whole torso, weight too heavy.","mistakesAr":"ابتعاد المرفق عن الجسم، تدوير الجذع كاملًا، وزن ثقيل أكثر من اللازم.","mistakesFr":"Coude qui s'éloigne du corps, tourner tout le torse, charge trop lourde.","safetyEn":"Keep this light and easy. Stop if you feel joint pain; if you are tired or a joint hurts, do only the easy bike or rest.","safetyAr":"حافظ على خفة وسهولة هذا التمرين. توقف إذا شعرت بألم في المفصل؛ وإذا شعرت بالتعب أو ألم المفاصل، اكتفِ بالدراجة الخفيفة أو الراحة.","safetyFr":"Garde cet exercice léger et facile. Arrête si tu ressens une douleur articulaire ; si tu es fatigué ou qu'une articulation fait mal, fais seulement le vélo facile ou repose-toi."},{"id":"goblet_squat","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Goblet Squat","nameAr":"قرفصاء الكأس بالدمبل","nameFr":"Goblet squat (squat avec haltère)","musclesEn":"Thighs, glutes","musclesAr":"الفخذ والأرداف","musclesFr":"Cuisses, fessiers","equipmentEn":"One dumbbell","equipmentAr":"دمبل واحد","equipmentFr":"Un haltère","instructionsEn":"1. Hold a dumbbell in front of your chest.\n2. Go down into a squat to a comfortable range.\n3. Push the floor with your feet to return.","instructionsAr":"1. أمسك دمبلاً أمام الصدر.\n2. انزل إلى القرفصاء بمدى مريح.\n3. ادفع الأرض بقدميك للعودة.","instructionsFr":"1. Tiens un haltère devant ta poitrine.\n2. Descends en squat jusqu'à une amplitude confortable.\n3. Pousse le sol avec tes pieds pour remonter.","mistakesEn":"Heels lifting, knees caving in, rounding the back.","mistakesAr":"رفع الكعبين، دخول الركبتين، تقويس الظهر.","mistakesFr":"Talons qui se décollent, genoux qui rentrent, dos qui s'arrondit.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"assisted_pullup","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Back","mode":"reps","nameEn":"Assisted Pull-up","nameAr":"العقلة بمساعدة الجهاز","nameFr":"Tractions assistées à la machine","musclesEn":"Back, arms","musclesAr":"الظهر والذراعين","musclesFr":"Dos, bras","equipmentEn":"Assisted pull-up machine","equipmentAr":"جهاز العقلة بمساعدة","equipmentFr":"Machine à tractions assistées","instructionsEn":"1. Adjust the assistance weight.\n2. Grip the handles.\n3. Pull your body up with control.\n4. Lower slowly.","instructionsAr":"1. اضبط وزن المساعدة.\n2. أمسك المقابض.\n3. اسحب جسمك للأعلى بتحكم.\n4. انزل ببطء.","instructionsFr":"1. Règle la charge d'assistance.\n2. Saisis les poignées.\n3. Tire ton corps vers le haut avec contrôle.\n4. Redescends lentement.","mistakesEn":"Swinging the body, partial range, dropping down fast.","mistakesAr":"أرجحة الجسم، مدى ناقص، النزول بسرعة.","mistakesFr":"Balancer le corps, amplitude partielle, redescendre vite.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"pallof_press","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Core","mode":"side","nameEn":"Pallof Press","nameAr":"ضغط بالوف بالكابل (ثبات الجذع)","nameFr":"Pallof press à la poulie","musclesEn":"Core stability (anti-rotation)","musclesAr":"ثبات الجذع (مقاومة الدوران)","musclesFr":"Stabilité du tronc (anti-rotation)","equipmentEn":"Cable machine","equipmentAr":"جهاز كابل","equipmentFr":"Poulie","instructionsEn":"1. Stand beside the cable machine.\n2. Hold the handle in front of your chest.\n3. Push your arms forward without letting your torso rotate.\n4. Return them slowly.","instructionsAr":"1. قف بجانب جهاز الكابل.\n2. أمسك المقبض أمام الصدر.\n3. ادفع الذراعين للأمام دون السماح للجذع بالدوران.\n4. أعدهما ببطء.","instructionsFr":"1. Tiens-toi à côté de la poulie.\n2. Tiens la poignée devant ta poitrine.\n3. Pousse les bras vers l'avant sans laisser le torse tourner.\n4. Ramène-les lentement.","mistakesEn":"Letting the torso rotate, holding the breath hard, weight too heavy.","mistakesAr":"السماح للجذع بالدوران، حبس النفس بقوة، وزن ثقيل أكثر من اللازم.","mistakesFr":"Laisser le torse tourner, bloquer fort la respiration, charge trop lourde.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"cable_woodchop","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Core","mode":"side","nameEn":"Cable Woodchop","nameAr":"قطع الخشب بالكابل (تدوير الجذع)","nameFr":"Woodchop à la poulie (rotation du tronc)","musclesEn":"Core rotation muscles (obliques)","musclesAr":"عضلات الجذع المسؤولة عن الدوران","musclesFr":"Muscles de rotation du tronc (obliques)","equipmentEn":"Cable machine","equipmentAr":"جهاز كابل","equipmentFr":"Poulie","instructionsEn":"1. Stand beside the cable machine.\n2. Hold the handle with both hands.\n3. Move it diagonally across your body.\n4. Control the movement without violent twisting.","instructionsAr":"1. قف بجانب جهاز الكابل.\n2. أمسك المقبض بكلتا اليدين.\n3. حركه قطرياً عبر الجسم.\n4. تحكم في الحركة دون التواء عنيف.","instructionsFr":"1. Tiens-toi à côté de la poulie.\n2. Tiens la poignée à deux mains.\n3. Déplace-la en diagonale devant ton corps.\n4. Contrôle le mouvement sans torsion violente.","mistakesEn":"Twisting only with the arms, violent rotation, weight too heavy.","mistakesAr":"التدوير بالذراعين فقط، التواء عنيف، وزن ثقيل أكثر من اللازم.","mistakesFr":"Tourner seulement avec les bras, torsion violente, charge trop lourde.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"seated_calf_raise","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Legs","mode":"reps","nameEn":"Seated Calf Raise","nameAr":"رفع السمانة جالسًا بالجهاز","nameFr":"Extension des mollets assis","musclesEn":"Calves (soleus)","musclesAr":"السمانة","musclesFr":"Mollets (soléaire)","equipmentEn":"Seated calf raise machine","equipmentAr":"جهاز رفع السمانة جالسًا","equipmentFr":"Machine à mollets assis","instructionsEn":"1. Sit on the machine.\n2. Raise your heels.\n3. Lower slowly.","instructionsAr":"1. اجلس على الجهاز.\n2. ارفع الكعبين.\n3. انزل ببطء.","instructionsFr":"1. Assieds-toi sur la machine.\n2. Soulève les talons.\n3. Redescends lentement.","mistakesEn":"Bouncing fast, partial range, letting the weight drop.","mistakesAr":"الارتداد بسرعة، مدى ناقص، ترك الوزن يسقط.","mistakesFr":"Rebondir vite, amplitude partielle, laisser tomber la charge.","safetyEn":"Warm up first. Use a weight you control with clean technique and stop 1–2 reps before failure. Stop if you feel sharp joint or tendon pain; muscle effort is fine, pain is a signal to stop and adjust.","safetyAr":"سخّن أولًا. استخدم وزنًا تتحكم فيه بتقنية نظيفة وتوقف قبل الفشل بتكرار أو تكرارين. توقف إذا شعرت بألم حاد في مفصل أو وتر؛ جهد العضلة طبيعي، أما الألم فهو إشارة للتوقف والتعديل.","safetyFr":"Échauffe-toi d'abord. Utilise une charge que tu contrôles avec une technique propre et arrête-toi 1 à 2 répétitions avant l'échec. Arrête si tu ressens une douleur vive dans une articulation ou un tendon ; l'effort musculaire, c'est normal, la douleur est un signal pour s'arrêter et ajuster."},{"id":"incline_treadmill_walking","isTendon":false,"isCustom":false,"favorite":false,"muscleGroup":"Cardio","mode":"duration","nameEn":"Incline Treadmill Walking","nameAr":"المشي المائل على جهاز المشي","nameFr":"Marche inclinée sur tapis","musclesEn":"Legs, heart and lungs (endurance)","musclesAr":"الرجلان والقلب والرئتان (التحمل)","musclesFr":"Jambes, cœur et poumons (endurance)","equipmentEn":"Treadmill (cardio machine)","equipmentAr":"جهاز المشي (كارديو)","equipmentFr":"Tapis de course (machine cardio)","instructionsEn":"1. Set the incline to a comfortable level.\n2. Walk at a pace you can maintain.\n3. Do not use a steep incline.","instructionsAr":"1. اضبط ميل الجهاز على مستوى مريح.\n2. امشِ بوتيرة تستطيع المحافظة عليها.\n3. لا تستخدم ميلاً شديداً.","instructionsFr":"1. Règle l'inclinaison à un niveau confortable.\n2. Marche à un rythme que tu peux tenir.\n3. N'utilise pas une inclinaison trop forte.","mistakesEn":"Incline too steep, holding the rails and leaning back, pace too fast to maintain.","mistakesAr":"ميل شديد أكثر من اللازم، مسك المقابض والميل للخلف، وتيرة سريعة لا يمكن المحافظة عليها.","mistakesFr":"Inclinaison trop forte, tenir les barres en se penchant en arrière, rythme trop rapide à tenir.","safetyEn":"Keep this light and easy. Stop if you feel joint pain; if you are tired or a joint hurts, do only the easy bike or rest.","safetyAr":"حافظ على خفة وسهولة هذا التمرين. توقف إذا شعرت بألم في المفصل؛ وإذا شعرت بالتعب أو ألم المفاصل، اكتفِ بالدراجة الخفيفة أو الراحة.","safetyFr":"Garde cet exercice léger et facile. Arrête si tu ressens une douleur articulaire ; si tu es fatigué ou qu'une articulation fait mal, fais seulement le vélo facile ou repose-toi."}],"programDays":[{"dayOfWeek":1,"type":"WORKOUT","titleEn":"Upper Body Strength","titleAr":"قوة الجزء العلوي","titleFr":"Force du haut du corps","goalEn":"Build chest, back, shoulder and arm strength.","goalAr":"تطوير قوة الصدر والظهر والكتفين والذراعين.","goalFr":"Développer la force des pectoraux, du dos, des épaules et des bras."},{"dayOfWeek":2,"type":"WORKOUT","titleEn":"Lower Body Strength","titleAr":"قوة الجزء السفلي","titleFr":"Force du bas du corps","goalEn":"Build leg, hip and calf strength.","goalAr":"تطوير قوة الرجلين والوركين والسمانة.","goalFr":"Développer la force des jambes, des hanches et des mollets."},{"dayOfWeek":3,"type":"REST","titleEn":"Rest","titleAr":"راحة","titleFr":"Repos","goalEn":"Complete rest from resistance training.","goalAr":"راحة كاملة من تمارين المقاومة.","goalFr":"Repos complet, sans entraînement en résistance."},{"dayOfWeek":4,"type":"RECOVERY","titleEn":"Light Recovery & Mobility Support","titleAr":"استشفاء خفيف ودعم المرونة","titleFr":"Récupération légère et mobilité","goalEn":"Light activity and support work without tiring the muscles before Friday. No floor exercises or yoga moves in the gym.","goalAr":"نشاط خفيف وتقوية مساعدة دون إرهاق العضلات قبل حصة الجمعة. هذا اليوم لا يحتوي على تمارين أرضية أو حركات يوغا داخل الجيم.","goalFr":"Activité légère et travail de soutien sans fatiguer les muscles avant vendredi. Pas d'exercices au sol ni de yoga à la salle."},{"dayOfWeek":5,"type":"WORKOUT","titleEn":"Full Body Strength","titleAr":"قوة الجسم كاملًا","titleFr":"Force du corps entier","goalEn":"Build general strength, stability and body control.","goalAr":"تطوير القوة العامة والثبات والتحكم بالجسم.","goalFr":"Développer la force générale, la stabilité et le contrôle du corps."},{"dayOfWeek":6,"type":"WORKOUT","titleEn":"Athletic Conditioning","titleAr":"اللياقة الرياضية","titleFr":"Conditionnement athlétique","goalEn":"Improve fitness, endurance, core and leg strength.","goalAr":"تحسين اللياقة والتحمل وقوة الجذع والرجلين.","goalFr":"Améliorer la condition physique, l'endurance, le tronc et les jambes."},{"dayOfWeek":7,"type":"REST","titleEn":"Complete Rest","titleAr":"راحة كاملة","titleFr":"Repos complet","goalEn":"Complete rest and recovery.","goalAr":"راحة كاملة واستشفاء.","goalFr":"Repos complet et récupération."}],"programExercises":[{"dayOfWeek":1,"exerciseId":"chest_press","sets":3,"repsText":"10","restSec":120,"mode":"reps"},{"dayOfWeek":1,"exerciseId":"lat_pulldown","sets":3,"repsText":"10","restSec":120,"mode":"reps"},{"dayOfWeek":1,"exerciseId":"seated_cable_row","sets":2,"repsText":"12","restSec":90,"mode":"reps"},{"dayOfWeek":1,"exerciseId":"shoulder_press","sets":2,"repsText":"10","restSec":90,"mode":"reps"},{"dayOfWeek":1,"exerciseId":"biceps_curl_machine","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":1,"exerciseId":"triceps_pushdown","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"leg_press","sets":3,"repsText":"10","restSec":120,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"seated_leg_curl","sets":3,"repsText":"12","restSec":90,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"leg_extension","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"romanian_deadlift","sets":2,"repsText":"10","restSec":90,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"standing_calf_raise","sets":2,"repsText":"15","restSec":60,"mode":"reps"},{"dayOfWeek":2,"exerciseId":"hip_abduction","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":4,"exerciseId":"stationary_bike","sets":1,"repsText":"10 min","restSec":0,"mode":"duration","durationSec":600},{"dayOfWeek":4,"exerciseId":"seated_leg_curl","sets":2,"repsText":"15","restSec":60,"mode":"reps","setsLabel":"1–2"},{"dayOfWeek":4,"exerciseId":"hip_abduction","sets":2,"repsText":"15","restSec":60,"mode":"reps","setsLabel":"1–2"},{"dayOfWeek":4,"exerciseId":"reverse_pec_deck","sets":2,"repsText":"15","restSec":60,"mode":"reps","setsLabel":"1–2"},{"dayOfWeek":4,"exerciseId":"cable_external_rotation","sets":1,"repsText":"12 / side","restSec":60,"mode":"side"},{"dayOfWeek":5,"exerciseId":"goblet_squat","sets":2,"repsText":"10","restSec":90,"mode":"reps"},{"dayOfWeek":5,"exerciseId":"incline_chest_press","sets":2,"repsText":"10","restSec":90,"mode":"reps"},{"dayOfWeek":5,"exerciseId":"assisted_pullup","sets":2,"repsText":"8","restSec":90,"mode":"reps"},{"dayOfWeek":5,"exerciseId":"face_pull","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":5,"exerciseId":"pallof_press","sets":2,"repsText":"10 / side","restSec":60,"mode":"side"},{"dayOfWeek":5,"exerciseId":"farmers_carry","sets":2,"repsText":"20 sec","restSec":60,"mode":"duration","durationSec":20},{"dayOfWeek":6,"exerciseId":"stationary_bike","sets":1,"repsText":"10 min","restSec":0,"mode":"duration","durationSec":600},{"dayOfWeek":6,"exerciseId":"cable_woodchop","sets":2,"repsText":"10 / side","restSec":60,"mode":"side"},{"dayOfWeek":6,"exerciseId":"seated_calf_raise","sets":2,"repsText":"15","restSec":60,"mode":"reps"},{"dayOfWeek":6,"exerciseId":"hip_abduction","sets":2,"repsText":"12","restSec":60,"mode":"reps"},{"dayOfWeek":6,"exerciseId":"incline_treadmill_walking","sets":1,"repsText":"8–10 min","restSec":0,"mode":"duration","durationSec":540}],"strings":{"en":{"app_name":"NG7 FITNESS","tagline":"Train Smarter. Build Strength.","get_started":"Get Started","welcome_desc":"Your strength, grip and tendon training — planned, tracked and progressing, in Arabic, English and French.","your_name":"Your name","language":"Language","units":"Units","experience":"Experience","beginner":"Beginner","intermediate":"Intermediate","advanced":"Advanced","goal":"Primary goal","goal_strength":"Strength","goal_muscle":"Muscle","goal_boxing":"Boxing speed","goal_health":"Health","home":"Home","workouts":"Workouts","progress":"Progress","profile":"Profile","hey":"Hey","ready":"Ready to build real strength?","weekly_progress":"Weekly Progress","workouts_done":"workouts done","todays_plan":"Today's Plan","start_workout":"Start Workout","continue_workout":"Continue Workout","view_day":"View day","rest_day":"Rest day — recovery is training too.","recovery_day":"Recovery day — light and easy.","activity":"Your Activity","sessions_week":"Sessions this week","minutes_week":"Minutes this week","sets_week":"Sets this week","insights":"Progress Insights","no_data_yet":"No workouts recorded yet. Your first session will appear here — every champion started with day one.","weekly_goal":"Weekly goal","tendon_grip":"Tendon & Grip Training","tendon_grip_desc":"Slow, progressive loading for wrists, forearms and grip.","this_week":"This week","previous_week":"Previous week","next_week":"Next week","not_started":"Not Started","in_progress":"In Progress","completed":"Completed","rest":"Rest","recovery":"Recovery","optional":"Optional","missed":"Missed","exercises":"Exercises","sets":"sets","reps":"reps","watch_video":"Watch Exercise Video","target_muscles":"Target muscles","equipment":"Equipment","instructions":"How to perform","mistakes":"Common mistakes","safety":"Safety","rest_time":"Rest","seconds":"sec","favorite":"Favorite","edit":"Edit","save":"Save","cancel":"Cancel","delete":"Delete","add_exercise":"Add exercise","replace":"Replace","remove":"Remove","custom_exercise":"Create custom exercise","exercise_name_en":"Name (English)","exercise_name_ar":"Name (Arabic)","muscle_group":"Muscle group","rename_day":"Rename day / change type","day_title_en":"Day title (English)","day_title_ar":"Day title (Arabic)","day_type":"Day type","type_workout":"Workout","type_recovery":"Recovery","type_optional":"Optional","type_rest":"Rest","reset_plan":"Reset plan to default","reset_plan_confirm":"Reset the weekly plan to the NG7 default? Your workout history stays.","move_up":"Move up","move_down":"Move down","live_workout":"Live Workout","pause":"Pause","resume":"Resume","finish":"Finish workout","finish_confirm":"Finish this workout and mark the day completed?","set":"Set","weight":"Weight","add_set":"Add set","skip_exercise":"Skip exercise","skipped":"Skipped","notes":"Notes","session_notes":"Session notes","rest_timer":"Rest Timer","custom":"Custom","reset":"Reset","skip":"Skip","daily_progress":"Day progress","workout_complete":"Workout complete!","great_job":"Great job. Consistency beats intensity — you showed up and finished.","new_pr":"New personal record!","weekly_goal_reached":"Weekly goal reached. Strong week!","summary":"Workout Summary","completed_workouts":"Completed","incomplete_workouts":"Incomplete","total_exercises":"Exercises","total_sets":"Sets","total_duration":"Duration","most_trained":"Most trained","muscle_focus":"Muscle Focus","personal_records":"Personal Records","best_weight":"Best weight","no_records":"No records yet — finish a workout with logged weights and your PRs will appear here.","week":"Week","month":"Month","year":"Year","all":"All","strength_chart":"Top weight over time","settings":"Settings","notifications":"Workout reminders","reminder_time":"Reminder time","reminder_days":"Reminder days","test_notification":"Send test notification","rest_default":"Default rest timer","vibration":"Vibration","sound":"Sound","haptics":"Haptic feedback","export_data":"Export data (JSON)","delete_data":"Delete all data","delete_confirm":"Delete ALL workout history, plan edits and settings? This cannot be undone.","export_done":"Export saved.","version":"NG7 FITNESS v1.0 — Train Smarter. Build Strength.","minutes":"min","optional_session":"Optional light session","est_duration":"Est. duration","encourage_1":"Small steps every week build real strength.","encourage_2":"Rest days are where muscles repair and grow.","encourage_3":"Technique first, weight second — always.","encourage_4":"You do not need a perfect week, just a consistent one.","encourage_5":"Strong tendons, strong grip, strong punches.","encourage_6":"Show up today; future you says thanks.","encourage_7":"Progress is progress, even when it is slow.","reminder_title":"NG7 FITNESS","reminder_body":"Time for today's workout. Small steps, real strength.","rest_done_title":"Rest finished","rest_done_body":"Next set — you have got this.","test_notif_body":"Notifications work. See you at the gym.","library":"Exercise library","search":"Search exercises","progression":"Progression","tendon_progression":"Add a little resistance only when the current level feels easy and pain-free for two sessions in a row. Slow tempo (2-3 seconds each way) and full control matter more than weight.","pick_exercise":"Pick an exercise","kg":"kg","lb":"lb","install_app":"Install app","import_data":"Import backup (JSON)","notif_permission":"Notification permission","enable_notifications":"Enable notifications","reminder_limit":"Reminders fire while the app is open or installed and recently used; browsers cannot guarantee exact background reminders.","all_exercises":"All exercises","back":"Back","done":"Done","today":"Today","duration":"Duration","edit_plan_hint":"Tap Edit to rename the day, change its type, and add, remove, replace or reorder exercises.","import_done":"Backup imported.","import_error":"Could not import that file.","confirm":"Confirm","add":"Add","estimated":"Estimated","level":"All levels","about_workout":"About this workout","about_push":"Build chest, shoulder and triceps strength with pressing movements.","about_pull":"Build back strength, biceps and forearm capacity with pulling movements.","about_recovery":"Light movement and mobility so your body repairs and grows.","about_legs":"Maintain balanced lower-body strength for power and speed.","about_upper":"Balanced upper-body session combining pushing and pulling.","about_grip":"Optional light grip and mobility work that must not interfere with recovery.","about_rest":"Complete recovery. Rest is where progress happens.","open_video_note":"Opens a YouTube search for this exact exercise.","all_time":"All","celebrate_text":"Great work — another step stronger. Rest well and come back ready.","common_mistakes":"Common mistakes","consistency":"Consistency","create_custom":"Create custom exercise","custom_seconds":"Custom seconds","data_local":"All data stays on this device. Export a backup to keep it safe.","day_name_ar":"Day name (Arabic)","day_name_en":"Day name (English)","delete_data_text":"This deletes your plan edits, history and settings on this device. Export a backup first if you want to keep them.","delete_exercise":"Delete exercise","deleted":"Deleted","exercises_done":"Exercises done","exported":"Backup exported","finish_text":"Finish this workout and mark the day completed?","finish_workout":"Finish workout","goal_general":"General fitness","great":"Great","group_arms":"Arms","group_back":"Back","group_cardio":"Cardio","group_chest":"Chest","group_custom":"Custom","group_grip":"Grip & forearms","group_legs":"Legs","group_mobility":"Mobility","group_shoulders":"Shoulders","hello":"Hello","how_to":"How to perform","incomplete":"Incomplete","mark_complete":"Mark set complete","minutes_short":"min","motivation_1":"Your first workout starts your story. One session at a time.","motivation_2":"Strong, controlled reps. You have got this.","motivation_3":"Every session counts — including recovery days. Progress is built, not rushed.","name_required":"Enter an exercise name","need_two_sessions":"Log this exercise in two sessions to see the trend.","no_account":"No account needed. Your data stays on your device.","notes_hint":"How did it feel? Anything to remember?","notif_denied":"Notifications are blocked. Allow them in browser/site settings.","notif_unsupported":"Notifications are not supported in this browser.","preferences":"Preferences","primary_goal":"Primary goal","progress_insights":"Progress insights","progress_sub":"Your real recorded training","progression_text":"When you reach the top of the rep range on every set with clean form, add a small amount of weight next time (about 1–2.5 kg) or one extra rep. Small steps, every week.","remove_set":"Remove set","reset_plan_text":"Restore the default weekly program? Your workout history stays.","rest_day_text":"Rest is where progress happens. Sleep well, eat well, come back stronger.","rest_done":"Rest complete","rest_seconds":"Rest (seconds)","resume_exercise":"Resume exercise","safety_generic":"Warm up first, use controlled form, and stop if you feel sharp joint pain. Progress gradually.","saved":"Saved","session_time":"Session time","sets_done":"Sets done","strength_progress":"Strength progress","tendon_grip_sub":"Wrist, forearm and grip strength with safe progression","tendon_safety":"Tendons adapt more slowly than muscles. Progress gradually, keep reps controlled, and never train through tendon or joint pain. Leave at least 48 hours before loading the same tendon hard again.","test_notification_body":"Notifications work. You are ready to train.","test_sent":"Test notification sent","total_sessions":"total sessions","training_time":"Training time","weekly_goal_hit":"Weekly goal reached — excellent consistency!","weekly_plan":"Your editable weekly program","weekly_summary":"Summary","welcome_text":"Train smarter, build real strength, and track every step.","workout":"Workout","workout_reminders":"Workout reminders","workouts_completed":"workouts completed","your_data":"Your data","replace_exercise":"Replace exercise","hero_title":"BUILD YOUR STRENGTH","hero_sub":"Smart queue, real pictures, and time that only counts when you train.","state_training":"Training","state_searching":"Searching for machine","state_waiting":"Machine busy — waiting","state_paused":"Paused","state_resting":"Resting","searching_btn":"Searching","machine_busy_btn":"Machine busy","found_it":"Found it — start","machine_free":"Machine is free — start","training_time_lbl":"Training time","total_time":"Total time","searching_time":"Searching","waiting_time":"Waiting","paused_time":"Paused","time_breakdown":"Time breakdown","smart_queue":"Smart Queue","busy_sheet_title":"Machine is busy?","busy_sheet_text":"Don't stand around. Do the next exercise and come back — NG7 will remind you.","do_next_come_back":"Do next exercise, come back later","wait_here":"Wait here","swap_alternative":"Swap: same-muscle alternative","waiting_machine_badge":"Waiting for machine","last_one_reminder":"Last one left — check if the machine is free now:","alternatives":"Alternatives (same muscle)","no_alternatives":"No alternative in your library for this muscle yet.","swapped_to":"Swapped to","moved_to_end":"Moved to the end of your queue","smart_suggestion":"Smart suggestion","apply":"Apply","suggest_add_weight":"Last time you hit the top reps. Try +{w} {u} today.","suggest_add_rep":"Same weight, aim for +1 rep on each set.","suggest_repeat":"Repeat last weight and own the form.","warmup_generator":"Warm-up sets","warmup_title":"Warm-up ramp","warmup_text":"Ramp up to your working weight without wasting energy.","add_warmups":"Add warm-up sets","warmup_added":"Warm-up sets added","warmup_set":"Warm-up","plate_calculator":"Plate calculator","plate_target":"Target weight","bar_weight":"Bar weight","per_side":"per side","plates_each_side":"Plates on each side","plate_remainder":"Closest loadable weight","effort":"Effort","effort_easy":"Easy","effort_good":"Good","effort_hard":"Hard","effort_summary":"Set effort","readiness":"Readiness check","readiness_sub":"One tap each — NG7 adjusts today's suggestion.","sleep":"Sleep","soreness":"Soreness","energy":"Energy","lvl_low":"Low","lvl_ok":"OK","lvl_great":"Great","lvl_sore":"Sore","lvl_fresh":"Fresh","readiness_low":"Low readiness: go about 10% lighter and stop 3 reps before failure. Showing up still counts.","readiness_mid":"Normal readiness: follow the plan and stop 1-2 reps before failure.","readiness_high":"High readiness: follow the plan — if warm-ups feel easy, take the +2.5 kg suggestion.","skip_readiness":"Skip","image_credit":"Exercise pictures: wger.de and Wikimedia Commons contributors, Creative Commons.","credits":"Credits","recent_sessions":"Recent sessions","history":"History","v2_new":"New in v2: liquid-glass nav, exercise pictures, Smart Queue for busy machines, searching/waiting timers, smart suggestions, warm-up ramp, plate calculator, effort + readiness.","exercise_name_fr":"Name (French)","day_name_fr":"Day name (French)","perm_granted":"granted","perm_denied":"blocked","perm_default":"not asked yet","perm_unsupported":"unsupported","v3_new":"New in v3: NG7 liquid glass, living stars, cinematic entry, direct motion with no rebound, and a full error audit with fixes.","brand_home":"NG7 FITNESS","group_core":"Core","program_title":"NG7 FITNESS — Final Training Program","program_sub":"Strength • Kickboxing preparation • Mobility","reserved_2h":"2 hours reserved for the session — not 2 hours of continuous training.","training_rules":"General training rules","rule_1":"Warm up 5–10 minutes before training.","rule_2":"Choose weights that allow correct technique.","rule_3":"Do not go to muscle failure on every set.","rule_4":"Rest 90–120 seconds on main exercises.","rule_5":"Rest 60–90 seconds on accessory exercises.","rule_6":"Increase weights gradually, only after mastering the movement.","rule_7":"Do not compensate for lost time by adding more exercises.","rule_8":"The 2 hours are not a mandatory training duration.","thu_easy_note":"Keep this session easy. If you feel tired or joint pain, do only the light bike or rest.","duration_lbl":"Duration","seconds_short":"sec","reps_per_side":"Reps / side","day_goal":"Goal","rest_complete":"Complete rest","v4_new":"New: your Final Training Program — 5 gym days, Wednesday and Sunday rest, machines/dumbbells/cables/cardio, a picture for every exercise."},"ar":{"app_name":"NG7 FITNESS","tagline":"تدرّب بذكاء. ابنِ قوتك.","get_started":"ابدأ الآن","welcome_desc":"تدريب القوة والقبضة والأوتار — مخطط ومتابَع ويتقدم، بالعربية والإنجليزية والفرنسية.","your_name":"اسمك","language":"اللغة","units":"الوحدات","experience":"الخبرة","beginner":"مبتدئ","intermediate":"متوسط","advanced":"متقدم","goal":"الهدف الأساسي","goal_strength":"قوة","goal_muscle":"عضلات","goal_boxing":"سرعة بوكس","goal_health":"صحة","home":"الرئيسية","workouts":"التمارين","progress":"التقدم","profile":"حسابي","hey":"أهلًا","ready":"جاهز تبني قوة حقيقية؟","weekly_progress":"تقدم الأسبوع","workouts_done":"تمرين منجز","todays_plan":"خطة اليوم","start_workout":"ابدأ التمرين","continue_workout":"أكمل التمرين","view_day":"عرض اليوم","rest_day":"يوم راحة — الاستشفاء جزء من التدريب.","recovery_day":"يوم استشفاء — خفيف وسهل.","activity":"نشاطك","sessions_week":"جلسات هذا الأسبوع","minutes_week":"دقائق هذا الأسبوع","sets_week":"مجموعات هذا الأسبوع","insights":"رؤى التقدم","no_data_yet":"لا توجد تمارين مسجلة بعد. جلستك الأولى ستظهر هنا — كل بطل بدأ بيوم أول.","weekly_goal":"هدف الأسبوع","tendon_grip":"تدريب الأوتار والقبضة","tendon_grip_desc":"تحميل بطيء ومتدرج للمعصم والساعد والقبضة.","this_week":"هذا الأسبوع","previous_week":"الأسبوع السابق","next_week":"الأسبوع التالي","not_started":"لم يبدأ","in_progress":"قيد التنفيذ","completed":"مكتمل","rest":"راحة","recovery":"استشفاء","optional":"اختياري","missed":"فائت","exercises":"التمارين","sets":"مجموعات","reps":"تكرار","watch_video":"مشاهدة فيديو التمرين","target_muscles":"العضلات المستهدفة","equipment":"المعدات","instructions":"طريقة الأداء","mistakes":"أخطاء شائعة","safety":"السلامة","rest_time":"الراحة","seconds":"ث","favorite":"المفضلة","edit":"تعديل","save":"حفظ","cancel":"إلغاء","delete":"حذف","add_exercise":"إضافة تمرين","replace":"استبدال","remove":"إزالة","custom_exercise":"إنشاء تمرين مخصص","exercise_name_en":"الاسم (إنجليزي)","exercise_name_ar":"الاسم (عربي)","muscle_group":"مجموعة العضلات","rename_day":"تسمية اليوم / تغيير النوع","day_title_en":"عنوان اليوم (إنجليزي)","day_title_ar":"عنوان اليوم (عربي)","day_type":"نوع اليوم","type_workout":"تمرين","type_recovery":"استشفاء","type_optional":"اختياري","type_rest":"راحة","reset_plan":"إعادة الخطة للافتراضي","reset_plan_confirm":"إعادة الخطة الأسبوعية لافتراضي NG7؟ سجل تمارينك يبقى.","move_up":"نقل للأعلى","move_down":"نقل للأسفل","live_workout":"تمرين مباشر","pause":"إيقاف مؤقت","resume":"استئناف","finish":"إنهاء التمرين","finish_confirm":"إنهاء هذا التمرين واعتبار اليوم مكتملًا؟","set":"مجموعة","weight":"الوزن","add_set":"إضافة مجموعة","skip_exercise":"تخطي التمرين","skipped":"تم تخطيه","notes":"ملاحظات","session_notes":"ملاحظات الجلسة","rest_timer":"مؤقت الراحة","custom":"مخصص","reset":"تصفير","skip":"تخطي","daily_progress":"تقدم اليوم","workout_complete":"اكتمل التمرين!","great_job":"عمل رائع. الاستمرارية أهم من الشدة — حضرت وأنهيت.","new_pr":"رقم قياسي شخصي جديد!","weekly_goal_reached":"حققت هدف الأسبوع. أسبوع قوي!","summary":"ملخص التمرين","completed_workouts":"مكتمل","incomplete_workouts":"غير مكتمل","total_exercises":"تمارين","total_sets":"مجموعات","total_duration":"المدة","most_trained":"الأكثر تدريبًا","muscle_focus":"تركيز العضلات","personal_records":"الأرقام القياسية","best_weight":"أفضل وزن","no_records":"لا أرقام بعد — أنهِ تمرينًا بأوزان مسجلة وستظهر أرقامك هنا.","week":"أسبوع","month":"شهر","year":"سنة","all":"الكل","strength_chart":"أعلى وزن عبر الوقت","settings":"الإعدادات","notifications":"تذكيرات التمرين","reminder_time":"وقت التذكير","reminder_days":"أيام التذكير","test_notification":"إرسال إشعار تجريبي","rest_default":"مؤقت الراحة الافتراضي","vibration":"الاهتزاز","sound":"الصوت","haptics":"الاهتزاز اللمسي","export_data":"تصدير البيانات (JSON)","delete_data":"حذف كل البيانات","delete_confirm":"حذف كل سجل التمارين وتعديلات الخطة والإعدادات؟ لا يمكن التراجع.","export_done":"تم حفظ التصدير.","version":"NG7 FITNESS v1.0 — تدرّب بذكاء. ابنِ قوتك.","minutes":"دقيقة","optional_session":"جلسة خفيفة اختيارية","est_duration":"المدة التقريبية","encourage_1":"خطوات صغيرة كل أسبوع تبني قوة حقيقية.","encourage_2":"أيام الراحة هي وقت إصلاح العضلات ونموها.","encourage_3":"الحركة الصح أولًا، والوزن ثانيًا — دائمًا.","encourage_4":"لا تحتاج أسبوعًا مثاليًا، فقط أسبوعًا مستمرًا.","encourage_5":"أوتار قوية، قبضة قوية، لكمات قوية.","encourage_6":"احضر اليوم؛ نفسك في المستقبل تشكرك.","encourage_7":"التقدم تقدم، حتى لو كان بطيئًا.","reminder_title":"NG7 FITNESS","reminder_body":"حان وقت تمرين اليوم. خطوات صغيرة، قوة حقيقية.","rest_done_title":"انتهت الراحة","rest_done_body":"المجموعة التالية — أنت قدها.","test_notif_body":"الإشعارات تعمل. نراك في النادي.","library":"مكتبة التمارين","search":"ابحث عن تمرين","progression":"التدرج","tendon_progression":"زد المقاومة قليلًا فقط عندما يصبح المستوى الحالي سهلًا وبدون ألم لجلستين متتاليتين. الإيقاع البطيء (2-3 ثوانٍ في كل اتجاه) والتحكم الكامل أهم من الوزن.","pick_exercise":"اختر تمرينًا","kg":"كغ","lb":"رطل","install_app":"تثبيت التطبيق","import_data":"استيراد نسخة احتياطية (JSON)","notif_permission":"إذن الإشعارات","enable_notifications":"تفعيل الإشعارات","reminder_limit":"تصل التذكيرات أثناء فتح التطبيق أو بعد تثبيته واستخدامه مؤخرًا؛ المتصفحات لا تضمن تذكيرات خلفية دقيقة.","all_exercises":"كل التمارين","back":"رجوع","done":"تم","today":"اليوم","duration":"المدة","edit_plan_hint":"اضغط تعديل لتسمية اليوم وتغيير نوعه وإضافة أو إزالة أو استبدال أو إعادة ترتيب التمارين.","import_done":"تم استيراد النسخة الاحتياطية.","import_error":"تعذر استيراد هذا الملف.","confirm":"تأكيد","add":"إضافة","estimated":"تقريبي","level":"كل المستويات","about_workout":"عن هذا التمرين","about_push":"ابنِ قوة الصدر والكتف والترايسبس بحركات الدفع.","about_pull":"ابنِ قوة الظهر والبايسبس والساعد بحركات السحب.","about_recovery":"حركة خفيفة ومرونة حتى يصلح جسمك نفسه وينمو.","about_legs":"حافظ على قوة متوازنة للجزء السفلي من أجل القوة والسرعة.","about_upper":"جلسة متوازنة للجزء العلوي تجمع الدفع والسحب.","about_grip":"عمل خفيف اختياري للقبضة والمرونة لا يتعارض مع الاستشفاء.","about_rest":"استشفاء كامل. الراحة هي وقت حدوث التقدم.","open_video_note":"يفتح بحث يوتيوب عن هذا التمرين بالضبط.","all_time":"الكل","celebrate_text":"عمل رائع — خطوة أخرى نحو القوة. ارتاح جيدًا وعد مستعدًا.","common_mistakes":"أخطاء شائعة","consistency":"الاستمرارية","create_custom":"إنشاء تمرين مخصص","custom_seconds":"ثوانٍ مخصصة","data_local":"كل البيانات تبقى على هذا الجهاز. صدّر نسخة احتياطية لحفظها.","day_name_ar":"اسم اليوم (عربي)","day_name_en":"اسم اليوم (إنجليزي)","delete_data_text":"سيحذف هذا تعديلات خطتك وسجلك وإعداداتك على هذا الجهاز. صدّر نسخة احتياطية أولًا إن أردت الاحتفاظ بها.","delete_exercise":"حذف التمرين","deleted":"تم الحذف","exercises_done":"تمارين منجزة","exported":"تم تصدير النسخة الاحتياطية","finish_text":"إنهاء هذا التمرين ووضع علامة اكتمال على اليوم؟","finish_workout":"إنهاء التمرين","goal_general":"لياقة عامة","great":"رائع","group_arms":"الذراعان","group_back":"الظهر","group_cardio":"كارديو","group_chest":"الصدر","group_custom":"مخصص","group_grip":"القبضة والساعد","group_legs":"الرجلان","group_mobility":"المرونة","group_shoulders":"الكتفان","hello":"مرحبًا","how_to":"طريقة التنفيذ","incomplete":"غير مكتمل","mark_complete":"وضع علامة إكمال المجموعة","minutes_short":"دقيقة","motivation_1":"تمرينك الأول يبدأ قصتك. جلسة واحدة في كل مرة.","motivation_2":"تكرارات قوية ومتحكم بها. أنت قادر على هذا.","motivation_3":"كل جلسة مهمة — بما فيها أيام الاستشفاء. التقدم يُبنى ولا يُستعجل.","name_required":"أدخل اسم التمرين","need_two_sessions":"سجّل هذا التمرين في جلستين لرؤية الاتجاه.","no_account":"لا حاجة لحساب. بياناتك تبقى على جهازك.","notes_hint":"كيف كان شعورك؟ أي شيء تريد تذكره؟","notif_denied":"الإشعارات محظورة. اسمح بها في إعدادات المتصفح/الموقع.","notif_unsupported":"الإشعارات غير مدعومة في هذا المتصفح.","preferences":"التفضيلات","primary_goal":"الهدف الأساسي","progress_insights":"رؤى التقدم","progress_sub":"تدريبك المسجل الحقيقي","progression_text":"عندما تصل إلى أعلى نطاق التكرارات في كل مجموعة بشكل نظيف، أضف وزنًا صغيرًا في المرة القادمة (حوالي 1–2.5 كغ) أو تكرارًا إضافيًا. خطوات صغيرة كل أسبوع.","remove_set":"إزالة مجموعة","reset_plan_text":"استعادة البرنامج الأسبوعي الافتراضي؟ سجل تمرينك يبقى.","rest_day_text":"الراحة هي وقت حدوث التقدم. نم جيدًا وكل جيدًا وعد أقوى.","rest_done":"انتهت الراحة","rest_seconds":"الراحة (ثوانٍ)","resume_exercise":"استئناف التمرين","safety_generic":"سخّن أولًا، واستخدم شكلًا متحكمًا به، وتوقف إذا شعرت بألم حاد في المفصل. تقدم تدريجيًا.","saved":"تم الحفظ","session_time":"وقت الجلسة","sets_done":"مجموعات منجزة","strength_progress":"تقدم القوة","tendon_grip_sub":"قوة المعصم والساعد والقبضة بتقدم آمن","tendon_safety":"الأوتار تتكيف أبطأ من العضلات. تقدم تدريجيًا، وحافظ على تكرارات متحكم بها، ولا تتدرب أبدًا رغم ألم الوتر أو المفصل. اترك 48 ساعة على الأقل قبل تحميل الوتر نفسه بقوة مجددًا.","test_notification_body":"الإشعارات تعمل. أنت مستعد للتدريب.","test_sent":"تم إرسال إشعار الاختبار","total_sessions":"جلسات إجمالية","training_time":"وقت التدريب","weekly_goal_hit":"تم تحقيق الهدف الأسبوعي — استمرارية ممتازة!","weekly_plan":"برنامجك الأسبوعي القابل للتعديل","weekly_summary":"الملخص","welcome_text":"تدرّب بذكاء، وابنِ قوة حقيقية، وتابع كل خطوة.","workout":"تمرين","workout_reminders":"تذكيرات التمرين","workouts_completed":"تمارين مكتملة","your_data":"بياناتك","replace_exercise":"استبدال تمرين","hero_title":"ابنِ قوتك","hero_sub":"طابور ذكي، صور حقيقية، ووقت لا يُحسب إلا وقت التمرين الفعلي.","state_training":"أتمرّن الآن","state_searching":"أبحث عن الجهاز","state_waiting":"الجهاز مشغول — أنتظر","state_paused":"إيقاف مؤقت","state_resting":"راحة بين المجموعات","searching_btn":"أبحث عن الجهاز","machine_busy_btn":"الجهاز مشغول","found_it":"وجدته — ابدأ","machine_free":"الجهاز صار فاضي — ابدأ","training_time_lbl":"وقت التمرين","total_time":"الوقت الكلي","searching_time":"البحث","waiting_time":"الانتظار","paused_time":"الإيقاف","time_breakdown":"تفصيل الوقت","smart_queue":"الطابور الذكي","busy_sheet_title":"الجهاز مشغول؟","busy_sheet_text":"لا تقف تنتظر. سوِّ التمرين اللي بعده وارجع له — NG7 بيذكّرك.","do_next_come_back":"سوِّ التمرين التالي وارجع لاحقًا","wait_here":"أنتظر هنا","swap_alternative":"بدّل: بديل لنفس العضلة","waiting_machine_badge":"بانتظار الجهاز","last_one_reminder":"بقي آخر تمرين — شوف إذا الجهاز صار فاضي الآن:","alternatives":"بدائل (نفس العضلة)","no_alternatives":"لا يوجد بديل في مكتبتك لهذه العضلة بعد.","swapped_to":"تم التبديل إلى","moved_to_end":"انتقل لنهاية الطابور","smart_suggestion":"اقتراح ذكي","apply":"طبّق","suggest_add_weight":"المرة الماضية وصلت لأعلى تكرارات. جرّب +{w} {u} اليوم.","suggest_add_rep":"نفس الوزن، واستهدف +1 تكرار في كل مجموعة.","suggest_repeat":"كرر وزن المرة الماضية وركّز على الحركة النظيفة.","warmup_generator":"مجموعات إحماء","warmup_title":"تدرّج الإحماء","warmup_text":"اصعد تدريجيًا لوزن التمرين بدون ما تضيّع طاقتك.","add_warmups":"أضف مجموعات الإحماء","warmup_added":"أُضيفت مجموعات الإحماء","warmup_set":"إحماء","plate_calculator":"حاسبة الأقراص","plate_target":"الوزن المستهدف","bar_weight":"وزن البار","per_side":"لكل جهة","plates_each_side":"الأقراص في كل جهة","plate_remainder":"أقرب وزن قابل للتحميل","effort":"الجهد","effort_easy":"سهلة","effort_good":"جيدة","effort_hard":"صعبة","effort_summary":"جهد المجموعات","readiness":"فحص الجاهزية","readiness_sub":"ضغطة واحدة لكل عنصر — وNG7 يضبط اقتراح اليوم.","sleep":"النوم","soreness":"ألم العضلات","energy":"الطاقة","lvl_low":"منخفض","lvl_ok":"عادي","lvl_great":"ممتاز","lvl_sore":"مؤلمة","lvl_fresh":"مرتاحة","readiness_low":"جاهزية منخفضة: خفف الوزن حوالي 10% وتوقف قبل الفشل بـ3 تكرارات. حضورك وحده إنجاز.","readiness_mid":"جاهزية عادية: اتبع الخطة وتوقف قبل الفشل بتكرار أو تكرارين.","readiness_high":"جاهزية عالية: اتبع الخطة — وإذا الإحماء كان سهلًا، خذ اقتراح +2.5 كغ.","skip_readiness":"تخطي","image_credit":"صور التمارين: مساهمو wger.de وويكيميديا كومنز، برخصة المشاع الإبداعي.","credits":"المصادر","recent_sessions":"الجلسات الأخيرة","history":"السجل","v2_new":"جديد v2: شريط زجاجي منزلق، صور للتمارين، طابور ذكي للأجهزة المشغولة، مؤقتات بحث وانتظار، اقتراحات ذكية، تدرّج إحماء، حاسبة أقراص، جهد وجاهزية.","exercise_name_fr":"الاسم (فرنسي)","day_name_fr":"اسم اليوم (فرنسي)","perm_granted":"مسموحة","perm_denied":"محظورة","perm_default":"لم يُطلب بعد","perm_unsupported":"غير مدعومة","v3_new":"جديد في الإصدار 3: زجاج NG7 السائل، نجوم حية، دخول سينمائي، حركة مباشرة بدون ارتداد، وفحص أخطاء كامل مع إصلاحات.","brand_home":"NG7 FITNESS","group_core":"الجذع","program_title":"NG7 FITNESS — برنامج التدريب النهائي","program_sub":"القوة • التحضير للكيك بوكسينغ • المرونة","reserved_2h":"ساعتان محجوزتان للحصة، وليستا ساعتين من التمرين المتواصل.","training_rules":"قواعد التدريب العامة","rule_1":"إحماء 5–10 دقائق قبل التدريب.","rule_2":"اختيار أوزان مناسبة للتقنية الصحيحة.","rule_3":"عدم الوصول للفشل العضلي في كل المجموعات.","rule_4":"راحة 90–120 ثانية للتمارين الأساسية.","rule_5":"راحة 60–90 ثانية للتمارين المساعدة.","rule_6":"زيادة الأوزان تدريجياً فقط بعد إتقان الأداء.","rule_7":"عدم تعويض الوقت المتأخر بزيادة التمارين.","rule_8":"عدم اعتبار الساعتين مدة إلزامية للتدريب.","thu_easy_note":"يجب أن تبقى الحصة سهلة، وإذا شعرت بالتعب أو ألم المفاصل يمكنك الاكتفاء بالدراجة الخفيفة أو الراحة.","duration_lbl":"المدة","seconds_short":"ثانية","reps_per_side":"تكرارات / جهة","day_goal":"الهدف","rest_complete":"راحة كاملة","v4_new":"جديد: برنامج التدريب النهائي — 5 أيام في الجيم، الأربعاء والأحد راحة، أجهزة ودمبل وكابل وكارديو، وصورة لكل تمرين."},"fr":{"app_name":"NG7 FITNESS","tagline":"Entraîne-toi malin. Construis ta force.","get_started":"Commencer","welcome_desc":"Ta force, ton grip et tes tendons — planifiés, suivis et en progression, en arabe, en anglais et en français.","your_name":"Ton prénom","language":"Langue","units":"Unités","experience":"Niveau","beginner":"Débutant","intermediate":"Intermédiaire","advanced":"Avancé","goal":"Objectif principal","goal_strength":"Force","goal_muscle":"Muscle","goal_boxing":"Vitesse en boxe","goal_health":"Santé","home":"Accueil","workouts":"Séances","progress":"Progrès","profile":"Profil","hey":"Salut","ready":"Prêt à construire une vraie force ?","weekly_progress":"Progrès de la semaine","workouts_done":"séances terminées","todays_plan":"Séance du jour","start_workout":"Commencer la séance","continue_workout":"Continuer la séance","view_day":"Voir le jour","rest_day":"Jour de repos — la récupération fait partie de l'entraînement.","recovery_day":"Jour de récupération — léger et facile.","activity":"Ton activité","sessions_week":"Séances cette semaine","minutes_week":"Minutes cette semaine","sets_week":"Séries cette semaine","insights":"Aperçu de tes progrès","no_data_yet":"Aucune séance enregistrée pour le moment. Ta première séance apparaîtra ici — chaque champion a commencé par un jour 1.","weekly_goal":"Objectif hebdomadaire","tendon_grip":"Entraînement Tendons & Grip","tendon_grip_desc":"Charge lente et progressive pour les poignets, les avant-bras et le grip.","this_week":"Cette semaine","previous_week":"Semaine précédente","next_week":"Semaine suivante","not_started":"Pas commencé","in_progress":"En cours","completed":"Terminé","rest":"Repos","recovery":"Récupération","optional":"Optionnel","missed":"Manqué","exercises":"Exercices","sets":"séries","reps":"répétitions","watch_video":"Regarder la vidéo de l'exercice","target_muscles":"Muscles ciblés","equipment":"Matériel","instructions":"Comment l'exécuter","mistakes":"Erreurs fréquentes","safety":"Sécurité","rest_time":"Repos","seconds":"s","favorite":"Favori","edit":"Modifier","save":"Enregistrer","cancel":"Annuler","delete":"Supprimer","add_exercise":"Ajouter un exercice","replace":"Remplacer","remove":"Retirer","custom_exercise":"Créer un exercice personnalisé","exercise_name_en":"Nom (anglais)","exercise_name_ar":"Nom (arabe)","muscle_group":"Groupe musculaire","rename_day":"Renommer le jour / changer le type","day_title_en":"Titre du jour (anglais)","day_title_ar":"Titre du jour (arabe)","day_type":"Type de jour","type_workout":"Séance","type_recovery":"Récupération","type_optional":"Optionnel","type_rest":"Repos","reset_plan":"Réinitialiser le programme par défaut","reset_plan_confirm":"Réinitialiser le programme hebdomadaire par défaut de NG7 ? Ton historique de séances reste.","move_up":"Monter","move_down":"Descendre","live_workout":"Séance en direct","pause":"Pause","resume":"Reprendre","finish":"Terminer la séance","finish_confirm":"Terminer cette séance et marquer le jour comme terminé ?","set":"Valider","weight":"Charge","add_set":"Ajouter une série","skip_exercise":"Passer l'exercice","skipped":"Passé","notes":"Notes","session_notes":"Notes de séance","rest_timer":"Minuteur de repos","custom":"Personnalisé","reset":"Réinitialiser","skip":"Passer","daily_progress":"Progrès du jour","workout_complete":"Séance terminée !","great_job":"Bravo. La régularité bat l'intensité — tu es venu et tu as fini.","new_pr":"Nouveau record personnel !","weekly_goal_reached":"Objectif hebdomadaire atteint. Belle semaine !","summary":"Résumé de la séance","completed_workouts":"Terminées","incomplete_workouts":"Incomplètes","total_exercises":"Exercices","total_sets":"Séries","total_duration":"Durée","most_trained":"Le plus entraîné","muscle_focus":"Focus musculaire","personal_records":"Records personnels","best_weight":"Meilleure charge","no_records":"Pas encore de records — termine une séance avec des charges enregistrées et tes records apparaîtront ici.","week":"Semaine","month":"Mois","year":"Année","all":"Tout","strength_chart":"Charge max dans le temps","settings":"Réglages","notifications":"Rappels de séance","reminder_time":"Heure du rappel","reminder_days":"Jours de rappel","test_notification":"Envoyer une notification test","rest_default":"Repos par défaut","vibration":"Vibration","sound":"Son","haptics":"Retour haptique","export_data":"Exporter les données (JSON)","delete_data":"Supprimer toutes les données","delete_confirm":"Supprimer TOUT l'historique, les modifications du programme et les réglages ? C'est irréversible.","export_done":"Export enregistré.","version":"NG7 FITNESS v1.0 — Entraîne-toi malin. Construis ta force.","minutes":"min","optional_session":"Séance légère optionnelle","est_duration":"Durée estimée","encourage_1":"De petits pas chaque semaine construisent une vraie force.","encourage_2":"Les jours de repos, c'est là que les muscles se réparent et grandissent.","encourage_3":"La technique d'abord, la charge ensuite — toujours.","encourage_4":"Pas besoin d'une semaine parfaite, juste d'une semaine régulière.","encourage_5":"Tendons forts, grip fort, coups forts.","encourage_6":"Montre-toi aujourd'hui ; ton futur toi te remercie.","encourage_7":"Un progrès reste un progrès, même lent.","reminder_title":"NG7 FITNESS","reminder_body":"C'est l'heure de ta séance du jour. Petits pas, vraie force.","rest_done_title":"Repos terminé","rest_done_body":"Série suivante — tu gères.","test_notif_body":"Les notifications fonctionnent. À la salle !","library":"Bibliothèque d'exercices","search":"Rechercher un exercice","progression":"Progression","tendon_progression":"Ajoute un peu de résistance seulement quand le niveau actuel semble facile et sans douleur deux séances de suite. Un tempo lent (2-3 secondes dans chaque sens) et un contrôle total comptent plus que la charge.","pick_exercise":"Choisis un exercice","kg":"kg","lb":"lb","install_app":"Installer l'application","import_data":"Importer une sauvegarde (JSON)","notif_permission":"Autorisation des notifications","enable_notifications":"Activer les notifications","reminder_limit":"Les rappels se déclenchent quand l'application est ouverte ou installée et utilisée récemment ; les navigateurs ne peuvent pas garantir des rappels exacts en arrière-plan.","all_exercises":"Tous les exercices","back":"Retour","done":"Terminé","today":"Aujourd'hui","duration":"Durée","edit_plan_hint":"Touche Modifier pour renommer le jour, changer son type et ajouter, retirer, remplacer ou réordonner les exercices.","import_done":"Sauvegarde importée.","import_error":"Impossible d'importer ce fichier.","confirm":"Confirmer","add":"Ajouter","estimated":"Estimé","level":"Tous niveaux","about_workout":"À propos de cette séance","about_push":"Construis la force des pectoraux, des épaules et des triceps avec des mouvements de poussée.","about_pull":"Construis la force du dos, des biceps et des avant-bras avec des mouvements de tirage.","about_recovery":"Mouvement léger et mobilité pour que ton corps se répare et grandisse.","about_legs":"Garde un bas du corps équilibré et fort, pour la puissance et la vitesse.","about_upper":"Séance haut du corps équilibrée, entre poussée et tirage.","about_grip":"Grip léger et mobilité en option, sans gêner la récupération.","about_rest":"Récupération complète. C'est au repos que les progrès se font.","open_video_note":"Ouvre une recherche YouTube pour cet exercice précis.","all_time":"Tout","celebrate_text":"Beau travail — encore un pas vers plus de force. Repose-toi bien et reviens prêt.","common_mistakes":"Erreurs fréquentes","consistency":"Régularité","create_custom":"Créer un exercice personnalisé","custom_seconds":"Secondes personnalisées","data_local":"Toutes les données restent sur cet appareil. Exporte une sauvegarde pour les garder en sécurité.","day_name_ar":"Nom du jour (arabe)","day_name_en":"Nom du jour (anglais)","delete_data_text":"Cela supprime tes modifications du programme, ton historique et tes réglages sur cet appareil. Exporte d'abord une sauvegarde si tu veux les garder.","delete_exercise":"Supprimer l'exercice","deleted":"Supprimé","exercises_done":"Exercices terminés","exported":"Sauvegarde exportée","finish_text":"Terminer cette séance et marquer le jour comme terminé ?","finish_workout":"Terminer la séance","goal_general":"Forme générale","great":"Super","group_arms":"Bras","group_back":"Dos","group_cardio":"Cardio","group_chest":"Pectoraux","group_custom":"Personnalisé","group_grip":"Grip & avant-bras","group_legs":"Jambes","group_mobility":"Mobilité","group_shoulders":"Épaules","hello":"Salut","how_to":"Comment l'exécuter","incomplete":"Incomplet","mark_complete":"Marquer la série comme terminée","minutes_short":"min","motivation_1":"Ta première séance commence ton histoire. Une séance à la fois.","motivation_2":"Répétitions fortes et contrôlées. Tu gères.","motivation_3":"Chaque séance compte — y compris les jours de récupération. Le progrès se construit, il ne se précipite pas.","name_required":"Entre un nom d'exercice","need_two_sessions":"Enregistre cet exercice sur deux séances pour voir la tendance.","no_account":"Aucun compte nécessaire. Tes données restent sur ton appareil.","notes_hint":"Comment tu l'as ressenti ? Quelque chose à retenir ?","notif_denied":"Les notifications sont bloquées. Autorise-les dans les réglages du navigateur/site.","notif_unsupported":"Les notifications ne sont pas prises en charge par ce navigateur.","preferences":"Préférences","primary_goal":"Objectif principal","progress_insights":"Aperçu de tes progrès","progress_sub":"Ton entraînement réel, enregistré","progression_text":"Quand tu atteins le haut de la fourchette de répétitions sur chaque série avec une technique propre, ajoute un peu de charge la prochaine fois (environ 1 à 2,5 kg) ou une répétition de plus. Petits pas, chaque semaine.","remove_set":"Retirer la série","reset_plan_text":"Restaurer le programme hebdomadaire par défaut ? Ton historique de séances reste.","rest_day_text":"C'est au repos que les progrès se font. Dors bien, mange bien, reviens plus fort.","rest_done":"Repos terminé","rest_seconds":"Repos (secondes)","resume_exercise":"Reprendre l'exercice","safety_generic":"Échauffe-toi d'abord, garde une technique contrôlée et arrête si tu ressens une douleur articulaire vive. Progresse graduellement.","saved":"Enregistré","session_time":"Temps de séance","sets_done":"Séries terminées","strength_progress":"Progression de la force","tendon_grip_sub":"Force des poignets, des avant-bras et du grip, avec une progression sûre","tendon_safety":"Les tendons s'adaptent plus lentement que les muscles. Progresse graduellement, garde des répétitions contrôlées et ne t'entraîne jamais à travers une douleur de tendon ou d'articulation. Laisse au moins 48 heures avant de charger fort le même tendon.","test_notification_body":"Les notifications fonctionnent. Tu es prêt à t'entraîner.","test_sent":"Notification test envoyée","total_sessions":"séances au total","training_time":"Temps d'entraînement","weekly_goal_hit":"Objectif hebdomadaire atteint — excellente régularité !","weekly_plan":"Ton programme hebdomadaire modifiable","weekly_summary":"Résumé","welcome_text":"Entraîne-toi malin, construis une vraie force et suis chaque étape.","workout":"Séance","workout_reminders":"Rappels de séance","workouts_completed":"séances terminées","your_data":"Tes données","replace_exercise":"Remplacer l'exercice","hero_title":"CONSTRUIS TA FORCE","hero_sub":"File intelligente, vraies photos, et un temps qui ne compte que quand tu t'entraînes.","state_training":"Entraînement","state_searching":"Recherche de la machine","state_waiting":"Machine occupée — attente","state_paused":"Pause","state_resting":"Repos","searching_btn":"Je cherche","machine_busy_btn":"Machine occupée","found_it":"Trouvée — je commence","machine_free":"Machine libre — je commence","training_time_lbl":"Temps d'entraînement","total_time":"Temps total","searching_time":"Recherche","waiting_time":"Attente","paused_time":"Pause","time_breakdown":"Répartition du temps","smart_queue":"File intelligente","busy_sheet_title":"La machine est occupée ?","busy_sheet_text":"Ne reste pas planté là. Fais l'exercice suivant et reviens — NG7 te le rappellera.","do_next_come_back":"Faire l'exercice suivant, revenir après","wait_here":"Attendre ici","swap_alternative":"Remplacer : alternative même muscle","waiting_machine_badge":"En attente de la machine","last_one_reminder":"Il ne reste que celui-ci — vérifie si la machine est libre maintenant :","alternatives":"Alternatives (même muscle)","no_alternatives":"Pas encore d'alternative dans ta bibliothèque pour ce muscle.","swapped_to":"Remplacé par","moved_to_end":"Déplacé à la fin de ta file","smart_suggestion":"Suggestion intelligente","apply":"Appliquer","suggest_add_weight":"La dernière fois, tu as atteint le haut des répétitions. Essaie +{w} {u} aujourd'hui.","suggest_add_rep":"Même charge, vise +1 répétition sur chaque série.","suggest_repeat":"Répète la dernière charge et maîtrise la technique.","warmup_generator":"Séries d'échauffement","warmup_title":"Montée en charge d'échauffement","warmup_text":"Monte vers ta charge de travail sans gaspiller d'énergie.","add_warmups":"Ajouter les séries d'échauffement","warmup_added":"Séries d'échauffement ajoutées","warmup_set":"Échauffement","plate_calculator":"Calculateur de disques","plate_target":"Charge visée","bar_weight":"Poids de la barre","per_side":"par côté","plates_each_side":"Disques de chaque côté","plate_remainder":"Charge la plus proche possible","effort":"Effort","effort_easy":"Facile","effort_good":"Bien","effort_hard":"Dur","effort_summary":"Effort des séries","readiness":"État de forme","readiness_sub":"Un toucher pour chaque — NG7 ajuste la suggestion du jour.","sleep":"Sommeil","soreness":"Courbatures","energy":"Énergie","lvl_low":"Bas","lvl_ok":"OK","lvl_great":"Super","lvl_sore":"Courbaturé","lvl_fresh":"Frais","readiness_low":"Forme basse : mets environ 10 % plus léger et arrête-toi 3 répétitions avant l'échec. Être venu compte déjà.","readiness_mid":"Forme normale : suis le programme et arrête-toi 1 à 2 répétitions avant l'échec.","readiness_high":"Forme au top : suis le programme — si l'échauffement semble facile, prends la suggestion +2,5 kg.","skip_readiness":"Passer","image_credit":"Photos des exercices : contributeurs wger.de et Wikimedia Commons, Creative Commons.","credits":"Crédits","recent_sessions":"Séances récentes","history":"Historique","v2_new":"Nouveau dans la v2 : navigation en verre liquide, photos des exercices, File intelligente pour les machines occupées, minuteurs de recherche/attente, suggestions intelligentes, montée d'échauffement, calculateur de disques, effort + état de forme.","exercise_name_fr":"Nom (français)","day_name_fr":"Nom du jour (français)","perm_granted":"autorisée","perm_denied":"bloquée","perm_default":"pas encore demandée","perm_unsupported":"non prise en charge","v3_new":"Nouveau dans la v3 : verre liquide NG7, étoiles vivantes, entrée cinématique, mouvement direct sans rebond, et audit complet avec corrections.","brand_home":"NG7 FITNESS","group_core":"Tronc","program_title":"NG7 FITNESS — Programme d'entraînement final","program_sub":"Force • Préparation kickboxing • Mobilité","reserved_2h":"2 heures réservées pour la séance — pas 2 heures d'entraînement continu.","training_rules":"Règles générales d'entraînement","rule_1":"Échauffement de 5 à 10 minutes avant l'entraînement.","rule_2":"Choisis des charges qui permettent une technique correcte.","rule_3":"N'allez pas à l'échec musculaire à chaque série.","rule_4":"Repos de 90 à 120 secondes sur les exercices principaux.","rule_5":"Repos de 60 à 90 secondes sur les exercices accessoires.","rule_6":"Augmente les charges progressivement, seulement après avoir maîtrisé le mouvement.","rule_7":"Ne compense pas le temps perdu en ajoutant des exercices.","rule_8":"Les 2 heures ne sont pas une durée d'entraînement obligatoire.","thu_easy_note":"Cette séance doit rester facile. Si tu es fatigué ou qu'une articulation fait mal, fais seulement le vélo léger ou repose-toi.","duration_lbl":"Durée","seconds_short":"s","reps_per_side":"Répétitions / côté","day_goal":"Objectif","rest_complete":"Repos complet","v4_new":"Nouveau : ton programme d'entraînement final — 5 jours à la salle, repos mercredi et dimanche, machines/haltères/poulies/cardio, une photo pour chaque exercice."}}};
const EXERCISE_IMAGES = {"bench_press":{"url":"https://wger.de/media/exercise-images/192/Bench-press-2.png.400x400_q85.png","credit":"Everkinetic","license":"CC-BY-SA 3"},"incline_db_press":{"url":"https://wger.de/media/exercise-images/16/Incline-press-1.png.400x400_q85.png","credit":"Everkinetic","license":"CC-BY-SA 3"},"shoulder_press":{"url":"https://wger.de/media/exercise-images/53/Shoulder-press-machine-2.png.400x400_q85.png","credit":"wger.de","license":"CC-BY-SA"},"lateral_raises":{"url":"https://wger.de/media/exercise-images/148/lateral-dumbbell-raises-large-1.png.400x400_q85.jpg","credit":"Everkinetic","license":"CC-BY-SA 3"},"triceps_pushdown":{"url":"https://wger.de/media/exercise-images/805/7a437824-e2cc-46e1-804a-674f0ea31d25.png.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA 4"},"lat_pulldown":{"url":"https://wger.de/media/exercise-images/158/0d51a0f2-622f-434b-beb8-1a003c54712a.png.400x400_q85.jpg","credit":"Franpol","license":"CC-BY-SA 4"},"seated_cable_row":{"url":"https://wger.de/media/exercise-images/1117/2555c4c3-a84d-47db-b83b-cbf721f12e45.png.400x400_q85.jpg","credit":"Franpol","license":"CC-BY-SA 4"},"face_pull":{"url":"https://wger.de/media/exercise-images/1732/d13b9adb-968e-4f73-95e6-b16690bcf616.jpg.400x400_q85.jpg","credit":"54str","license":"CC-BY-SA 4"},"hammer_curl":{"url":"https://wger.de/media/exercise-images/86/Bicep-hammer-curl-2.png.400x400_q85.png","credit":"Everkinetic","license":"CC-BY-SA 3"},"biceps_curl":{"url":"https://wger.de/media/exercise-images/81/Biceps-curl-2.png.400x400_q85.png","credit":"Everkinetic","license":"CC-BY-SA 3"},"triceps_extension":{"url":"https://wger.de/media/exercise-images/659/a60452f1-e2ea-43fe-baa6-c1a2208d060c.png.400x400_q85.jpg","credit":"Franpol","license":"CC-BY-SA 4"},"incline_chest_press":{"url":"https://wger.de/media/exercise-images/925/67dbb1c9-b378-46f9-adb6-1f55b3d3007a.png.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA 4"},"chest_supported_row":{"url":"https://wger.de/media/exercise-images/1283/e7262f70-7512-408a-8d00-4c499ef632fc.jpg.400x400_q85.jpg","credit":"carlos3c","license":"CC-BY-SA 4"},"squat":{"url":"https://wger.de/media/exercise-images/1801/60043328-1cfb-4289-9865-aaf64d5aaa28.jpg.400x400_q85.jpg","credit":"Workout Guru","license":"CC-BY-SA 4"},"leg_press":{"url":"https://wger.de/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA 4"},"leg_curl":{"url":"https://wger.de/media/exercise-images/364/b318dde9-f5f2-489f-940a-cd864affb9e3.png.400x400_q85.png","credit":"Franpol","license":"CC-BY-SA 4"},"calf_raises":{"url":"https://wger.de/media/exercise-images/622/9a429bd0-afd3-4ad0-8043-e9beec901c81.jpeg.400x400_q85.jpg","credit":"clafal","license":"CC-BY-SA 4"},"wrist_curls":{"url":"https://wger.de/media/exercise-images/51/f1730f56-7aca-4566-8338-3e42b1bee6e1.webp.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA 4"},"wrist_mobility":{"url":"https://wger.de/media/exercise-images/2680/566cfe8f-ee9a-4f4c-8d1f-f8d71f4779ba.png.400x400_q85.jpg","credit":"wger contributor","license":"CC-BY-SA 4"},"chest_press":{"url":"https://wger.de/media/exercise-images/129/dbad8cd0-5eeb-4de2-8d9e-80c7770735fd.png.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA"},"biceps_curl_machine":{"url":"https://wger.de/media/exercise-images/193/Preacher-curl-3-1.png.400x400_q85.png","credit":"Everkinetic","license":"CC-BY-SA"},"seated_leg_curl":{"url":"https://wger.de/media/exercise-images/117/seated-leg-curl-large-1.png.400x400_q85.jpg","credit":"Everkinetic","license":"CC-BY-SA"},"leg_extension":{"url":"https://wger.de/media/exercise-images/369/3f31c84f-a6d9-4476-924e-c3766f006798.webp.400x400_q85.jpg","credit":"gustavo5","license":"CC-BY-SA"},"romanian_deadlift":{"url":"https://wger.de/media/exercise-images/1652/0306c8c0-70cc-45d4-92de-6fa72ceaa834.webp.400x400_q85.jpg","credit":"AlucardEvil40","license":"CC-BY-SA"},"standing_calf_raise":{"url":"https://wger.de/media/exercise-images/622/9a429bd0-afd3-4ad0-8043-e9beec901c81.jpeg.400x400_q85.jpg","credit":"clafal","license":"CC-BY-SA"},"hip_abduction":{"url":"https://wger.de/media/exercise-images/1748/923a3ff7-c269-49bd-9f03-697151a40f06.jpg.400x400_q85.jpg","credit":"wger contributor","license":"CC-BY-SA"},"stationary_bike":{"url":"https://wger.de/media/exercise-images/1618/c18baedc-ff98-4fb2-b4f5-38a05c12f637.png.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA"},"reverse_pec_deck":{"url":"https://wger.de/media/exercise-images/822/74affc0d-03b6-4f33-b5f4-a822a2615f68.png.400x400_q85.jpg","credit":"cshep442","license":"CC-BY-SA"},"cable_external_rotation":{"url":"https://wger.de/media/exercise-images/142/b84ecc74-b636-48c3-9f42-b725b8a584ae.webp.400x400_q85.jpg","credit":"gustavo5","license":"CC-BY-SA"},"goblet_squat":{"url":"https://wger.de/media/exercise-images/203/1c052351-2af0-4227-aeb0-244008e4b0a8.jpeg.400x400_q85.jpg","credit":"philip","license":"CC-BY-SA"},"assisted_pullup":{"url":"https://wger.de/media/exercise-images/475/b0554016-16fd-4dbe-be47-a2a17d16ae0e.jpg.400x400_q85.jpg","credit":"Imobard","license":"CC-BY-SA"},"pallof_press":{"url":"https://wger.de/media/exercise-images/1194/34c03421-0803-4859-a2b0-5710f2bd94cd.png.400x400_q85.png","credit":"wger contributor","license":"CC-BY-SA"},"farmers_carry":{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Farmer%27s_Walk_small.jpg/500px-Farmer%27s_Walk_small.jpg","credit":"Johann van den Bergh","license":"CC BY 3.0"},"seated_calf_raise":{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/SeatedCalfRaiseMachineExercise.JPG/500px-SeatedCalfRaiseMachineExercise.JPG","credit":"George Stepanek","license":"CC BY-SA 3.0"},"incline_treadmill_walking":{"url":"https://wger.de/media/exercise-images/1615/7792295c-83b6-4ea8-9353-ce02f0ad2559.jpg.400x400_q85.jpg","credit":"wger contributor","license":"CC-BY-SA"}};
const LS_KEY = "ng7fitness_v1";
const GROUP_COLORS = {Chest:"#438BFF",Back:"#765BFF",Shoulders:"#8BD8FF",Arms:"#58D9A5",
  Legs:"#FF9F43",Forearms:"#FFD166",Grip:"#FFD166",Mobility:"#B9A8FF",Cardio:"#FF6B7A",Core:"#FF8FAB",Custom:"#A9BBD8"};
const GROUP_ICONS = {Chest:"🏋️",Back:"🧲",Shoulders:"🔺",Arms:"💪",Legs:"🦵",
  Forearms:"✊",Grip:"✊",Mobility:"🧘",Cardio:"🚶",Core:"🧱",Custom:"⭐"};

function detectLang(){const l=((navigator.language||"en")+"").toLowerCase();return l.startsWith("fr")?"fr":l.startsWith("ar")?"ar":"en";}
function defaultPrefs(){return{onboarded:false,name:"",language:detectLang(),units:"kg",
  experience:"beginner",goal:"strength",notifications:false,reminderHour:17,reminderMinute:30,
  reminderDays:[1,2,4,5,6],restDefaultSec:90,vibration:true,sound:true,haptics:true,weeklyGoal:5};}
function seedState(){
  return {version:3,programVersion:2,prefs:defaultPrefs(),
    exercises:JSON.parse(JSON.stringify(DATA.exercises)),
    programDays:JSON.parse(JSON.stringify(DATA.programDays)),
    programExercises:DATA.programExercises.map((p,i)=>({id:"pe"+i,...p,sortOrder:i})),
    sessions:{}};
}
const TIMER_STATES_SAFE=["training","searching","waiting","paused","resting"];
function emptyBuckets(){return{training:0,searching:0,waiting:0,paused:0,resting:0};}
function migrateState(st){
  if(!st||typeof st!=="object"||!st.prefs||typeof st.prefs!=="object"||
     !Array.isArray(st.exercises)||!st.exercises.length)return seedState();
  const seed=seedState();
  st.prefs=Object.assign(defaultPrefs(),st.prefs);
  if(!["en","ar","fr"].includes(st.prefs.language))st.prefs.language=detectLang();
  if(!["kg","lb"].includes(st.prefs.units))st.prefs.units="kg";
  if(!["beginner","intermediate","advanced"].includes(st.prefs.experience))st.prefs.experience="beginner";
  if(!["strength","muscle","boxing","general"].includes(st.prefs.goal))st.prefs.goal="strength";
  st.prefs.name=String(st.prefs.name||"");
  st.prefs.onboarded=!!st.prefs.onboarded;
  st.prefs.weeklyGoal=Math.min(7,Math.max(1,Number(st.prefs.weeklyGoal)||5));
  st.prefs.restDefaultSec=Math.min(1800,Math.max(5,Number(st.prefs.restDefaultSec)||90));
  st.prefs.reminderHour=Math.min(23,Math.max(0,Number(st.prefs.reminderHour)||0));
  st.prefs.reminderMinute=Math.min(59,Math.max(0,Number(st.prefs.reminderMinute)||0));
  st.prefs.reminderDays=Array.isArray(st.prefs.reminderDays)
    ?[...new Set(st.prefs.reminderDays.map(Number).filter(d=>d>=1&&d<=7))].sort():[1,2,4,5,6];
  ["notifications","vibration","sound","haptics"].forEach(k=>st.prefs[k]=!!st.prefs[k]);
  /* Final program migration (once): replace the program with Nabil's FINAL
     TRAINING PROGRAM, refresh seed exercise content, add new exercises.
     History, PRs, settings, favorites and custom exercises are preserved;
     later user edits are never overwritten (programVersion gate). */
  const finalProgram=st.programVersion!==2;
  const seedEx=Object.fromEntries(DATA.exercises.map(e=>[e.id,e]));
  st.exercises=st.exercises.filter(e=>e&&typeof e==="object"&&e.id).map(e=>{
    const base=seedEx[e.id]||{};
    ["nameEn","nameAr","nameFr","musclesEn","musclesAr","musclesFr","equipmentEn","equipmentAr",
     "equipmentFr","instructionsEn","instructionsAr","instructionsFr","mistakesEn","mistakesAr",
     "mistakesFr","safetyEn","safetyAr","safetyFr"].forEach(f=>{
       if(finalProgram&&base[f])e[f]=base[f];
       else if(typeof e[f]!=="string")e[f]=base[f]||e.nameEn||e.nameAr||"";});
    if(finalProgram&&base.muscleGroup)e.muscleGroup=base.muscleGroup;
    if(!GROUP_COLORS[e.muscleGroup])e.muscleGroup=base.muscleGroup||"Custom";
    if(base.mode)e.mode=base.mode;
    if(!["reps","duration","side"].includes(e.mode))e.mode="reps";
    e.isTendon=!!e.isTendon;e.isCustom=!!e.isCustom;e.favorite=!!e.favorite;
    return e;});
  if(!st.exercises.length)st.exercises=seed.exercises;
  if(finalProgram){
    const have=new Set(st.exercises.map(e=>e.id));
    seed.exercises.forEach(e=>{if(!have.has(e.id))st.exercises.push(e);});
    st.programDays=seed.programDays;
    st.programExercises=seed.programExercises;
    st.prefs.weeklyGoal=5;
    if(JSON.stringify(st.prefs.reminderDays)==="[1,2,4,5]")
      st.prefs.reminderDays=[1,2,4,5,6];
  }
  const exIds=new Set(st.exercises.map(e=>e.id));
  if(!Array.isArray(st.programDays))st.programDays=[];
  st.programDays=seed.programDays.map(sd=>{
    const d=st.programDays.find(x=>x&&x.dayOfWeek===sd.dayOfWeek);
    if(!d)return sd;
    if(!["WORKOUT","RECOVERY","OPTIONAL","REST"].includes(d.type))d.type=sd.type;
    ["titleEn","titleAr","titleFr","goalEn","goalAr","goalFr"].forEach(f=>{
      if(typeof d[f]!=="string"||!d[f])d[f]=sd[f]||"";});
    return d;});
  if(!Array.isArray(st.programExercises))st.programExercises=seed.programExercises;
  st.programExercises=st.programExercises
    .filter(x=>x&&typeof x==="object"&&exIds.has(x.exerciseId)&&x.dayOfWeek>=1&&x.dayOfWeek<=7)
    .map((x,i)=>{x.id=String(x.id||"pe"+i);
      x.sets=Math.min(10,Math.max(1,Number(x.sets)||3));
      x.repsText=String(x.repsText||"10");
      x.restSec=Math.max(0,Number(x.restSec)||0);
      if(!["reps","duration","side"].includes(x.mode))x.mode="reps";
      x.durationSec=Math.max(0,Number(x.durationSec)||0);
      if(typeof x.setsLabel!=="string"||!x.setsLabel)delete x.setsLabel;
      x.sortOrder=Number.isFinite(Number(x.sortOrder))?Number(x.sortOrder):i;
      return x;});
  if(!st.sessions||typeof st.sessions!=="object"||Array.isArray(st.sessions))st.sessions={};
  Object.keys(st.sessions).forEach(key=>{
    const sess=st.sessions[key];
    if(!sess||typeof sess!=="object"||!/^\d{4}-\d{2}-\d{2}$/.test(key)){
      delete st.sessions[key];return;}
    sess.date=key;
    if(!["IN_PROGRESS","COMPLETED"].includes(sess.status))sess.status="IN_PROGRESS";
    sess.notes=String(sess.notes||"");
    sess.durationSec=Math.max(0,Number(sess.durationSec)||0);
    if(!Array.isArray(sess.items))sess.items=[];
    sess.items=sess.items.filter(it=>it&&typeof it==="object"&&it.exerciseId).map(it=>{
      it.skipped=!!it.skipped;it.waitingMachine=!!it.waitingMachine;
      if(!Array.isArray(it.sets))it.sets=[];
      it.sets=it.sets.filter(x=>x&&typeof x==="object").map(x=>{
        x.weightKg=Math.max(0,Number(x.weightKg)||0);
        x.reps=Math.max(0,Number(x.reps)||0);
        x.durationSec=Math.max(0,Number(x.durationSec)||0);
        x.done=!!x.done;x.warmup=!!x.warmup;
        if(!["easy","good","hard"].includes(x.effort))x.effort=null;
        return x;});
      return it;});
    if(!sess.timeBuckets||typeof sess.timeBuckets!=="object"){
      sess.timeBuckets=emptyBuckets();
      sess.timeBuckets.training=sess.durationSec||0;
      sess.timerState=sess.status==="COMPLETED"?"done":(sess.runningSince?"training":"paused");
      sess.timerSince=sess.runningSince||null;
    }else{
      TIMER_STATES_SAFE.forEach(k=>sess.timeBuckets[k]=Math.max(0,Number(sess.timeBuckets[k])||0));
      if(sess.status==="COMPLETED"){sess.timerState="done";sess.timerSince=null;}
      else if(!TIMER_STATES_SAFE.includes(sess.timerState)){
        sess.timerState="paused";sess.timerSince=Date.now();}
    }
    if(sess.readiness!==null&&typeof sess.readiness!=="object")sess.readiness=null;
    if(sess.readiness===undefined)sess.readiness=null;
  });
  st.version=3;st.programVersion=2;
  return st;
}
let state;
try{ state = migrateState(JSON.parse(localStorage.getItem(LS_KEY))); }
catch(e){ state = seedState(); }
let saveWarned=false;
function save(){ try{localStorage.setItem(LS_KEY,JSON.stringify(state));return true;}
  catch(e){ if(!saveWarned){saveWarned=true;
    try{toast(t("import_error"));}catch(_){}} return false; } }

const ui = {view:"home",date:null,exerciseId:null,from:"home",weekOffset:0,
  progressRange:"week",prExercise:null,editDay:false,ob:null,search:"",pickerFor:null,
  readinessDraft:{},readinessSkipped:false,_pillGeo:{}};
let deferredInstall = null;
window.addEventListener("beforeinstallprompt",(e)=>{e.preventDefault();deferredInstall=e;
  /* never rebuild onboarding/live inputs under the user for an install prompt */
  if(state.prefs.onboarded&&(ui.view==="home"||ui.view==="profile"))render();});

/* ---------- i18n / helpers ---------- */
const lang = ()=>state.prefs.language;
const t = (k)=> (DATA.strings[lang()] && DATA.strings[lang()][k]) || DATA.strings.en[k] || k;
const esc = (s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANG_SUFFIX={en:"En",ar:"Ar",fr:"Fr"};
const exField=(e,base)=>e[base+(LANG_SUFFIX[lang()]||"En")]||e[base+"En"]||e[base+"Ar"]||"";
const exName = (e)=> exField(e,"name");
const exSub  = (e)=> lang()==="en" ? (e.nameAr||"") : (e.nameEn||"");
const dayTitle = (d)=> d["title"+(LANG_SUFFIX[lang()]||"En")]||d.titleEn||d.titleAr||"";
const dayGoal = (d)=> d? (d["goal"+(LANG_SUFFIX[lang()]||"En")]||d.goalEn||d.goalAr||"") : "";
const setsLbl = (p)=> (p.setsLabel||p.sets)+" × "+p.repsText;
const groupName = (g)=> t("group_"+g.toLowerCase()) !== "group_"+g.toLowerCase() ? t("group_"+g.toLowerCase()) : g;
function videoUrl(e){return "https://www.youtube.com/results?search_query="+
  encodeURIComponent(e.nameEn+" proper form").replace(/%20/g,"+");}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;
  el.classList.add("show");clearTimeout(toast._h);toast._h=setTimeout(()=>el.classList.remove("show"),2600);}
function buzz(p){ if(state.prefs.vibration && navigator.vibrate) navigator.vibrate(p); }
function beep(){ if(!state.prefs.sound) return;
  try{const ctx=beep._c||(beep._c=new (window.AudioContext||window.webkitAudioContext)());
    if(ctx.state==="suspended")ctx.resume();
    [880,1174,1568].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=f;o.type="sine";g.gain.value=.18;o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+i*.16);o.stop(ctx.currentTime+i*.16+.15);});}catch(e){} }

/* ---------- dates ---------- */
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const todayIso=()=>iso(new Date());
function parseIso(s){const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c);}
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x;}
function dowMon(d){return ((d.getDay()+6)%7)+1;} // Mon=1..Sun=7
function mondayOf(d){return addDays(d,-(dowMon(d)-1));}
function fmtDate(s){return parseIso(s).toLocaleDateString({ar:"ar",fr:"fr-FR",en:"en-GB"}[lang()]||"en-GB",
  {weekday:"long",day:"numeric",month:"long",year:"numeric"});}
function fmtShort(s){return parseIso(s).toLocaleDateString({ar:"ar",fr:"fr-FR",en:"en-GB"}[lang()]||"en-GB",{day:"numeric",month:"short"});}
function fmtDur(sec){sec=Math.max(0,Math.round(sec));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
  return h? h+":"+pad(m)+":"+pad(s) : m+":"+pad(s);}
function fmtDurLong(sec){const m=Math.round(sec/60);return m>=60? Math.floor(m/60)+"h "+(m%60)+"m" : m+" "+t("minutes_short");}
const DAY_NAMES={en:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
  ar:["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"],
  fr:["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"]};
const DAY_SHORT={en:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
  ar:["اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت","أحد"],
  fr:["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"]};

/* ---------- program / sessions ---------- */
const exerciseById=id=>state.exercises.find(e=>e.id===id);
const programDay=dow=>state.programDays.find(d=>d.dayOfWeek===dow);
function programItems(dow){return state.programExercises.filter(p=>p.dayOfWeek===dow)
  .sort((a,b)=>a.sortOrder-b.sortOrder);}
function sessionFor(dateIso){return state.sessions[dateIso]||null;}
function dayStatus(dateIso){
  const dow=dowMon(parseIso(dateIso)), pd=programDay(dow), s=sessionFor(dateIso);
  if(s&&s.status==="COMPLETED")return{key:"completed",color:"green"};
  if(s&&s.status==="IN_PROGRESS")return{key:"in_progress",color:"blue"};
  if(pd&&(pd.type==="REST"||pd.type==="RECOVERY"))return{key:pd.type==="REST"?"rest":"recovery",color:"purple"};
  if(dateIso<todayIso()&&pd&&pd.type==="WORKOUT")return{key:"missed",color:"orange"};
  return{key:"not_started",color:"grey"};
}
function completionPct(dateIso){
  const s=sessionFor(dateIso);
  if(s){const sets=s.items.filter(i=>!i.skipped).flatMap(i=>i.sets.filter(x=>!x.warmup));
    if(!sets.length)return s.status==="COMPLETED"?100:0;
    return Math.round(100*sets.filter(x=>x.done).length/sets.length);}
  const items=programItems(dowMon(parseIso(dateIso)));
  return items.length?0:(programDay(dowMon(parseIso(dateIso)))?.type==="REST"?100:0);
}
function lastSet(exId){
  const dates=Object.keys(state.sessions).sort().reverse();
  for(const d of dates){const s=state.sessions[d];
    const item=s.items.find(i=>i.exerciseId===exId);
    if(item){const done=[...item.sets].reverse().find(x=>x.done&&!x.warmup&&(x.weightKg>0||x.reps>0||x.durationSec>0));
      if(done)return done;}}
  return null;
}
function ensureSession(dateIso){
  let s=sessionFor(dateIso);
  if(s)return s;
  const dow=dowMon(parseIso(dateIso));
  s={date:dateIso,status:"IN_PROGRESS",startedAt:Date.now(),finishedAt:null,
     durationSec:0,runningSince:Date.now(),notes:"",readiness:null,
     timeBuckets:emptyBuckets(),timerState:"training",timerSince:Date.now(),
     items:programItems(dow).map(p=>{
       const last=lastSet(p.exerciseId);
       const repsNum=parseInt(p.repsText)||10;
       return{exerciseId:p.exerciseId,skipped:false,waitingMachine:false,
         sets:Array.from({length:p.sets},()=>({weightKg:last?last.weightKg:0,
           reps:p.mode==="duration"?0:(last&&last.reps?last.reps:repsNum),
           durationSec:p.mode==="duration"
             ?(last&&last.durationSec?last.durationSec:(p.durationSec||0)):0,
           done:false,effort:null,warmup:false}))};})};
  state.sessions[dateIso]=s;save();return s;
}
/* v2 time control: timestamp-based buckets. Searching/waiting/paused/resting
   never count as training time; closing the app mid-wait keeps exact times. */
const TIMER_STATES=["training","searching","waiting","paused","resting"];
function sessionTimes(s,now=Date.now()){
  const b=Object.assign(emptyBuckets(),s.timeBuckets||{});
  if(s.timerSince&&TIMER_STATES.includes(s.timerState))
    b[s.timerState]+=Math.max(0,Math.floor((now-s.timerSince)/1000));
  b.total=b.training+b.searching+b.waiting+b.paused+b.resting;
  return b;
}
function setTimerState(s,next){
  if(!s||s.status==="COMPLETED")return;
  const now=Date.now(),b=sessionTimes(s,now);
  s.timeBuckets={training:b.training,searching:b.searching,waiting:b.waiting,
    paused:b.paused,resting:b.resting};
  s.timerState=next;s.timerSince=now;
  s.durationSec=b.training;
  s.runningSince=next==="training"?now:null;
  save();
}
function lastSessionSets(exId,excludeDate){
  const dates=Object.keys(state.sessions).filter(d=>d!==excludeDate).sort().reverse();
  for(const d of dates){const item=state.sessions[d].items.find(i=>i.exerciseId===exId);
    if(item){const done=item.sets.filter(x=>x.done&&!x.warmup&&(x.weightKg>0||x.reps>0));
      if(done.length)return done;}}
  return null;
}
function smartSuggestion(exId,repsText,excludeDate){
  const done=lastSessionSets(exId,excludeDate);
  if(!done)return null;
  const nums=String(repsText||"").match(/\d+/g)?.map(Number)||[];
  const top=nums.length?Math.max(...nums):10, bottom=nums.length?Math.min(...nums):top;
  const weight=Math.max(...done.map(x=>x.weightKg));
  if(weight>0&&done.every(x=>x.reps>=top))
    return{kind:"weight",weightKg:Math.round((weight+2.5)*2)/2,addKg:2.5};
  if(done.every(x=>x.reps>=bottom))return{kind:"rep",weightKg:weight};
  return{kind:"repeat",weightKg:weight};
}
function plateCalc(targetKg,barKg=20){
  const plates=[25,20,15,10,5,2.5,1.25];
  let perSide=Math.max(0,(targetKg-barKg)/2);const out=[];
  for(const p of plates){const n=Math.floor((perSide+1e-9)/p);
    if(n>0){out.push({plate:p,count:n});perSide=Math.round((perSide-n*p)*100)/100;}}
  const loaded=barKg+2*out.reduce((a,x)=>a+x.plate*x.count,0);
  return{perSide:out,loadedKg:Math.round(loaded*100)/100};
}
function warmupRamp(workingKg){
  if(!workingKg||workingKg<=20)return[{weightKg:20,reps:8},{weightKg:20,reps:5}];
  const round25=v=>Math.max(20,Math.round(v/2.5)*2.5);
  const steps=[{weightKg:20,reps:8},{weightKg:round25(workingKg*.5),reps:5},
    {weightKg:round25(workingKg*.7),reps:3},{weightKg:round25(workingKg*.85),reps:1}];
  return steps.filter((x,i)=>i===0||x.weightKg>steps[i-1].weightKg)
    .filter(x=>x.weightKg<workingKg);
}
function weekDates(offset){const mon=addDays(mondayOf(new Date()),offset*7);
  return Array.from({length:7},(_,i)=>iso(addDays(mon,i)));}
function weekProgress(offset=0){
  const dates=weekDates(offset);
  const planned=dates.filter(d=>{const pd=programDay(dowMon(parseIso(d)));
    return pd&&pd.type!=="REST"&&programItems(dowMon(parseIso(d))).length>0;});
  const done=planned.filter(d=>sessionFor(d)?.status==="COMPLETED").length;
  return{done,planned:planned.length,pct:planned.length?Math.round(100*done/planned.length):0,dates};
}
function rangeStart(range){
  const now=new Date();
  if(range==="week")return iso(mondayOf(now));
  if(range==="month")return iso(addDays(now,-29));
  if(range==="year")return iso(addDays(now,-364));
  return "0000-01-01";
}
function statsFor(range){
  const from=rangeStart(range);
  const inRange=Object.values(state.sessions).filter(s=>s.date>=from);
  const done=inRange.filter(s=>s.status==="COMPLETED");
  let sets=0,exercises=0;const muscle={};
  const effort={easy:0,good:0,hard:0};
  inRange.forEach(s=>s.items.forEach(i=>{if(i.skipped)return;
    i.sets.forEach(x=>{if(x.done&&!x.warmup&&effort[x.effort]!==undefined)effort[x.effort]++;});
    const d=i.sets.filter(x=>x.done&&!x.warmup).length;
    if(d>0){exercises++;sets+=d;const g=exerciseById(i.exerciseId)?.muscleGroup||"Custom";
      muscle[g]=(muscle[g]||0)+d;}}));
  const incomplete=inRange.filter(s=>s.status!=="COMPLETED").length;
  const duration=done.reduce((a,s)=>a+sessionTimes(s).training,0);
  const searching=done.reduce((a,s)=>a+sessionTimes(s).searching,0);
  const waiting=done.reduce((a,s)=>a+sessionTimes(s).waiting,0);
  const most=Object.entries(muscle).sort((a,b)=>b[1]-a[1])[0];
  return{done:done.length,incomplete,sets,exercises,duration,searching,waiting,effort,muscle,
    mostTrained:most?most[0]:null,sessions:inRange};
}
function personalRecords(){
  const map={};
  Object.values(state.sessions).forEach(s=>s.items.forEach(i=>{
    i.sets.forEach(x=>{if(!x.done||x.warmup||x.weightKg<=0||x.reps<=0)return;
      const cur=map[i.exerciseId];
      if(!cur||x.weightKg>cur.weightKg||(x.weightKg===cur.weightKg&&x.reps>cur.reps))
        map[i.exerciseId]={exerciseId:i.exerciseId,weightKg:x.weightKg,reps:x.reps,date:s.date};});}));
  return Object.values(map).sort((a,b)=>b.weightKg-a.weightKg);
}
function weightHistory(exId){
  const byDate={};
  Object.values(state.sessions).forEach(s=>{const item=s.items.find(i=>i.exerciseId===exId);
    if(!item)return;const top=Math.max(0,...item.sets.filter(x=>x.done&&!x.warmup).map(x=>x.weightKg));
    if(top>0)byDate[s.date]=Math.max(byDate[s.date]||0,top);});
  return Object.entries(byDate).sort().map(([date,kg])=>({date,kg}));
}
const toDisplay=kg=>state.prefs.units==="lb"?Math.round(kg*2.20462*2)/2:kg;
const fromDisplay=v=>state.prefs.units==="lb"?Math.round(v/2.20462*100)/100:v;
const unitLbl=()=>state.prefs.units==="lb"?t("lb"):t("kg");
function estMinutes(dow){const items=programItems(dow);
  const sec=items.reduce((a,p)=>a+p.sets*((p.mode==="duration"?(p.durationSec||60):45)+p.restSec),0);
  return Math.max(10,Math.round(sec/60/5)*5);}
function rulesHtml(){
  return `<div class="card"><h3>📋 ${esc(t("training_rules"))}</h3>
    <p class="muted small" style="margin:0 0 8px">⏱ ${esc(t("reserved_2h"))}</p>
    ${[1,2,3,4,5,6,7,8].map(i=>`<p class="muted small" style="margin:0 0 6px">• ${esc(t("rule_"+i))}</p>`).join("")}</div>`;
}

/* ---------- notifications ---------- */
async function notify(title,body){
  if(!("Notification"in window)||Notification.permission!=="granted")return false;
  try{
    if("serviceWorker"in navigator){
      const reg=await navigator.serviceWorker.getRegistration();
      if(reg){await reg.showNotification(title,{body,icon:"icons/icon-192.png",
        badge:"icons/icon-192.png",vibrate:[120,60,120]});return true;}
    }
    new Notification(title,{body,icon:"icons/icon-192.png"});return true;
  }catch(e){return false;}
}
function reminderCheck(){
  const p=state.prefs;
  if(!p.notifications||!("Notification"in window)||Notification.permission!=="granted")return;
  const now=new Date();
  if(!p.reminderDays.includes(dowMon(now)))return;
  if(now.getHours()!==p.reminderHour||now.getMinutes()!==p.reminderMinute)return;
  const key="ng7_last_reminder";
  if(localStorage.getItem(key)===todayIso())return;
  localStorage.setItem(key,todayIso());
  const pd=programDay(dowMon(now));
  notify(t("reminder_title"), t("reminder_body")+" — "+(pd?dayTitle(pd):""));
}
setInterval(reminderCheck,30000);

/* ---------- charts (inline SVG, no library) ---------- */
function barChart(values,labels,color="#438BFF"){
  const max=Math.max(1,...values),W=320,H=130,bw=W/values.length;
  let bars="";
  values.forEach((v,i)=>{const h=Math.max(3,(H-34)*v/max),x=i*bw+bw*.22,y=H-22-h;
    bars+=`<rect x="${x}" y="${y}" width="${bw*.56}" height="${h}" rx="6" fill="${color}" opacity="${v?1:.25}"/>`+
      `<text x="${i*bw+bw/2}" y="${H-6}" fill="#A9BBD8" font-size="10" text-anchor="middle">${esc(labels[i])}</text>`+
      (v?`<text x="${i*bw+bw/2}" y="${y-5}" fill="#F5F8FF" font-size="10" font-weight="700" text-anchor="middle">${v}</text>`:"");});
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${bars}</svg>`;
}
function lineChart(points){
  if(points.length<2)return "";
  const W=320,H=130,padL=8,padR=8,padT=14,padB=22;
  const vals=points.map(p=>p.kg),min=Math.min(...vals),max=Math.max(...vals);
  const span=(max-min)||1;
  const X=i=>padL+(W-padL-padR)*i/(points.length-1);
  const Y=v=>padT+(H-padT-padB)*(1-(v-min)/span);
  const path=points.map((p,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(p.kg).toFixed(1)).join(" ");
  const area=path+` L${X(points.length-1)} ${H-padB} L${X(0)} ${H-padB} Z`;
  const dots=points.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.kg)}" r="3.5" fill="#8BD8FF"/>`).join("");
  const gid="lg"+(++artSeq);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8BD8FF"/><stop offset="1" stop-color="#765BFF"/></linearGradient></defs>
    <path d="${area}" fill="rgba(67,139,255,.18)"/>
    <path d="${path}" fill="none" stroke="url(#${gid})" stroke-width="3" stroke-linecap="round"/>${dots}
    <text x="${padL}" y="${H-6}" fill="#A9BBD8" font-size="10">${esc(fmtShort(points[0].date))}</text>
    <text x="${W-padR}" y="${H-6}" fill="#A9BBD8" font-size="10" text-anchor="end">${esc(fmtShort(points[points.length-1].date))}</text>
  </svg>`;
}
function donut(segments){
  const total=segments.reduce((a,s)=>a+s.value,0);
  if(!total)return "";
  const R=52,C=2*Math.PI*R;let off=0,parts="";
  segments.forEach(s=>{const frac=s.value/total;
    parts+=`<circle cx="70" cy="70" r="${R}" fill="none" stroke="${s.color}" stroke-width="20"
      stroke-dasharray="${(frac*C).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-off*C).toFixed(1)}"
      transform="rotate(-90 70 70)"/>`;off+=frac;});
  return `<svg viewBox="0 0 140 140" style="width:140px;height:140px" role="img">${parts}
    <text x="70" y="66" fill="#F5F8FF" font-size="20" font-weight="800" text-anchor="middle">${total}</text>
    <text x="70" y="84" fill="#A9BBD8" font-size="10" text-anchor="middle">${esc(t("sets_done"))}</text></svg>`;
}

/* ---------- shared UI pieces ---------- */
let artSeq=0;
function logoMark(size=118){
  const gid="ng7bar"+(++artSeq);
  return `<button type="button" class="logo-mark droplet" data-action="brand" aria-label="${esc(t("brand_home"))}" style="width:${size}px;height:${size}px">
    <svg width="58" height="30" viewBox="0 0 58 30" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="#8BD8FF"/><stop offset=".55" stop-color="#438BFF"/><stop offset="1" stop-color="#765BFF"/></linearGradient></defs><g fill="url(#${gid})"><rect x="2" y="8" width="6" height="14" rx="3"/><rect x="10" y="4" width="6" height="22" rx="3"/><rect x="42" y="4" width="6" height="22" rx="3"/><rect x="50" y="8" width="6" height="14" rx="3"/><rect x="16" y="13" width="26" height="4" rx="2"/></g></svg><span class="ng7">NG7</span></button>`;
}
function statusPill(dateIso){
  const st=dayStatus(dateIso);
  return `<span class="pill ${st.color}"><span class="dot ${st.color}"></span>${esc(t(st.key))}</span>`;
}
function fallbackArt(e){
  const c=GROUP_COLORS[e.muscleGroup]||"#438BFF";
  const gid="fb"+(++artSeq)+"-"+String(e.id).replace(/[^a-z0-9]/gi,"");
  return `<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" x2="1">
      <stop offset="0" stop-color="#8BD8FF"/><stop offset=".55" stop-color="${c}"/>
      <stop offset="1" stop-color="#765BFF"/></linearGradient></defs>
    <circle cx="36" cy="36" r="30" fill="rgba(139,216,255,.10)" stroke="rgba(200,230,255,.35)"/>
    <g fill="url(#${gid})">
      <rect x="8" y="26" width="7" height="20" rx="3.5"/><rect x="17" y="20" width="7" height="32" rx="3.5"/>
      <rect x="48" y="20" width="7" height="32" rx="3.5"/><rect x="57" y="26" width="7" height="20" rx="3.5"/>
      <rect x="24" y="33.5" width="24" height="5" rx="2.5"/></g>
    <text x="36" y="63" font-size="13" text-anchor="middle">${GROUP_ICONS[e.muscleGroup]||"🏋️"}</text></svg>`;
}
function exThumb(e){
  const img=EXERCISE_IMAGES[e.id];
  if(!img)return `<span class="exthumb noimg"><span class="fallback">${fallbackArt(e)}</span></span>`;
  return `<span class="exthumb"><img src="${img.url}" alt="${esc(exName(e))}" loading="lazy" decoding="async"
    onerror="this.parentElement.classList.add('noimg');this.remove()">
    <span class="fallback">${fallbackArt(e)}</span></span>`;
}
function exHero(e){
  const img=EXERCISE_IMAGES[e.id];
  if(!img)return `<div class="exhero noimg"><span class="fallback">${fallbackArt(e)}</span></div>`;
  return `<div class="exhero"><img src="${img.url}" alt="${esc(exName(e))}" loading="lazy" decoding="async"
    onerror="this.parentElement.classList.add('noimg');this.remove()">
    <span class="fallback">${fallbackArt(e)}</span></div>`;
}
function timeBreakdownHtml(s){
  const b=sessionTimes(s);
  const cell=(v,l)=>`<div class="stat"><div class="num">${fmtDur(v)}</div><div class="lbl">${esc(l)}</div></div>`;
  return `<div class="timegrid" style="grid-template-columns:repeat(4,1fr)">
    ${cell(b.training,t("training_time_lbl"))}${cell(b.searching,t("searching_time"))}
    ${cell(b.waiting,t("waiting_time"))}${cell(b.total,t("total_time"))}</div>`;
}
function exerciseRow(p,dateIso){
  const e=exerciseById(p.exerciseId);if(!e)return "";
  return `<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}" data-from="day" data-date="${dateIso}">
    ${exThumb(e)}
    <span class="grow"><strong>${esc(exName(e))}</strong><br>
      <span class="muted small">${esc(setsLbl(p))} · ${esc(groupName(e.muscleGroup))}</span></span>
    <span class="chev">›</span></button>`;
}
function headerRow(title,sub){
  return `<div class="row between" style="margin-bottom:14px">
    <button type="button" class="brand-glass droplet" data-action="brand" aria-label="${esc(t("brand_home"))}">NG7</button>
    <div class="grow"><h1>${esc(title)}</h1>${sub?`<p class="muted small" style="margin:0">${esc(sub)}</p>`:""}</div>
    <div class="avatar">${esc((state.prefs.name||"N").trim().charAt(0).toUpperCase()||"N")}</div></div>`;
}

/* ---------- onboarding ---------- */
function viewOnboarding(){
  if(!ui.ob)ui.ob={name:state.prefs.name,language:state.prefs.language,units:state.prefs.units,
    experience:state.prefs.experience,goal:state.prefs.goal};
  const ob=ui.ob;
  const chips=(field,opts)=>`<div class="chiprow">${opts.map(([v,l])=>
    `<button class="chip ${ob[field]===v?"on":""}" aria-pressed="${ob[field]===v}" data-action="ob-set" data-field="${field}" data-value="${v}">${esc(l)}</button>`).join("")}</div>`;
  return `<div class="view">
    <div class="logo-wrap">${logoMark()}
      <h1 style="margin-top:16px">NG7 FITNESS</h1>
      <p class="muted">${esc(t("tagline"))}</p>
      <p class="small">${esc(t("welcome_text"))}</p></div>
    <div class="card">
      <label class="field"><span>${esc(t("your_name"))}</span>
        <input type="text" id="ob-name" value="${esc(ob.name)}" placeholder="Nabil" autocomplete="name"></label>
      <label class="field"><span>${esc(t("language"))}</span>
        ${chips("language",[["ar","العربية"],["en","English"],["fr","Français"]])}</label>
      <label class="field"><span>${esc(t("units"))}</span>
        ${chips("units",[["kg",t("kg")],["lb",t("lb")]])}</label>
      <label class="field"><span>${esc(t("experience"))}</span>
        ${chips("experience",[["beginner",t("beginner")],["intermediate",t("intermediate")],["advanced",t("advanced")]])}</label>
      <label class="field"><span>${esc(t("primary_goal"))}</span>
        ${chips("goal",[["strength",t("goal_strength")],["muscle",t("goal_muscle")],
          ["boxing",t("goal_boxing")],["general",t("goal_general")]])}</label>
      <button class="btn" data-action="ob-finish">${esc(t("get_started"))}</button>
      <p class="tiny muted" style="text-align:center;margin-top:10px">${esc(t("no_account"))}</p>
    </div></div>`;
}

/* ---------- home ---------- */
function viewHome(){
  const today=todayIso(),dow=dowMon(new Date()),pd=programDay(dow);
  const wp=weekProgress(0),st=statsFor("week"),all=statsFor("all");
  const name=state.prefs.name||"";
  const greet=t("hello")+(name?", "+name:"")+" 👋";
  const items=programItems(dow);
  const hist=weightHistory(personalRecords()[0]?.exerciseId||"");
  const insight=hist.length>=2?lineChart(hist):null;
  const consistency=wp.planned?Math.round(100*Math.min(wp.done,state.prefs.weeklyGoal)/state.prefs.weeklyGoal):0;
  return `<div class="view">
    ${headerRow(greet,fmtDate(today))}
    <div class="hero-title">${esc(t("hero_title"))}</div>
    <p class="muted small" style="margin-bottom:14px">${esc(t("hero_sub"))}</p>
    ${deferredInstall?`<div class="card"><div class="row between">
      <div class="grow"><h3>${esc(t("install_app"))}</h3>
      <p class="muted small" style="margin:0">NG7 FITNESS</p></div>
      <button class="btn small" data-action="install">${esc(t("install_app"))}</button></div></div>`:""}
    <div class="card">
      <div class="row between"><h3>${esc(t("weekly_progress"))}</h3>
        <strong style="font-size:22px">${wp.pct}%</strong></div>
      <div class="progressbar"><div style="width:${wp.pct}%"></div></div>
      <p class="muted small" style="margin-top:8px">${wp.done}/${wp.planned} ${esc(t("workouts_completed"))}
        · ${esc(t("weekly_goal"))}: ${state.prefs.weeklyGoal}</p>
    </div>
    <div class="card">
      <div class="row between"><h3>${esc(t("todays_plan"))}</h3>${statusPill(today)}</div>
      <div class="bigvisual">${pd&&pd.type==="REST"?"😴":pd&&pd.type==="RECOVERY"?"🧘":"🏋️"}</div>
      <h2 style="margin:0 0 4px">${esc(pd?dayTitle(pd):"")}</h2>
      ${pd&&dayGoal(pd)?`<p class="muted small" style="margin:0 0 6px">🎯 ${esc(dayGoal(pd))}</p>`:""}
      <p class="muted small">${items.length} ${esc(t("exercises"))} · ~${estMinutes(dow)} ${esc(t("minutes_short"))}
        · ${completionPct(today)}% ${esc(t("completed"))}</p>
      ${pd&&pd.type!=="REST"?`<p class="muted small">⏱ ${esc(t("reserved_2h"))}</p>`:""}
      ${sessionFor(today)?.status==="COMPLETED"
        ?`<button class="btn ghost" data-action="open-day" data-date="${today}">${esc(t("view_day"))}</button>`
        :pd&&pd.type!=="REST"
        ?`<button class="btn" data-action="start-live" data-date="${today}">${esc(sessionFor(today)?t("continue_workout"):t("start_workout"))}</button>
          <button class="btn ghost" style="margin-top:10px" data-action="open-day" data-date="${today}">${esc(t("view_day"))}</button>`
        :`<p>${esc(t("rest_day_text"))}</p>
          <button class="btn ghost" data-action="open-day" data-date="${today}">${esc(t("view_day"))}</button>`}
    </div>
    <div class="statgrid">
      <div class="stat"><div class="num">${st.done}</div><div class="lbl">${esc(t("sessions_week"))}</div></div>
      <div class="stat"><div class="num">${fmtDurLong(st.duration)}</div><div class="lbl">${esc(t("training_time"))}</div></div>
      <div class="stat"><div class="num">${consistency}%</div><div class="lbl">${esc(t("consistency"))}</div></div>
    </div>
    <div class="card" style="margin-top:14px">
      <h3>${esc(t("progress_insights"))}</h3>
      ${insight||`<div class="empty"><div class="big">📈</div><p>${esc(t("no_data_yet"))}</p>
        <p class="small">${esc(t("motivation_1"))}</p></div>`}
      ${all.done?`<p class="muted small">${all.done} ${esc(t("total_sessions"))} · ${all.sets} ${esc(t("sets_done"))}</p>`:""}
    </div>
    <button class="exrow" data-action="nav" data-view="workouts">
      <span class="exicon">🗓️</span>
      <span class="grow"><strong>${esc(t("program_title"))}</strong><br>
      <span class="muted small">${esc(t("program_sub"))}</span></span><span class="chev">›</span></button>
    <button class="exrow" data-action="nav" data-view="tendon">
      <span class="exicon">✊</span>
      <span class="grow"><strong>${esc(t("tendon_grip"))}</strong><br>
      <span class="muted small">${esc(t("tendon_grip_sub"))}</span></span><span class="chev">›</span></button>
    <button class="exrow" data-action="nav" data-view="library">
      <span class="exicon">📚</span>
      <span class="grow"><strong>${esc(t("library"))}</strong><br>
      <span class="muted small">${state.exercises.length} ${esc(t("exercises"))}</span></span><span class="chev">›</span></button>
  </div>`;
}

/* ---------- workouts / calendar ---------- */
function viewWorkouts(){
  const dates=weekDates(ui.weekOffset),wp=weekProgress(ui.weekOffset);
  const sel=ui.date&&dates.includes(ui.date)?ui.date:(ui.weekOffset===0?todayIso():dates[0]);
  const cal=dates.map((d,i)=>{const st=dayStatus(d);
    return `<button class="day ${d===todayIso()?"today":""} ${d===sel?"sel":""}"
      aria-label="${esc(fmtDate(d))} — ${esc(t(st.key))}"
      data-action="select-date" data-date="${d}">${parseIso(d).getDate()}
      <span class="dot ${st.color}"></span></button>`;}).join("");
  const dayCards=dates.map(d=>{const dow=dowMon(parseIso(d)),pd=programDay(dow);
    const items=programItems(dow);
    return `<button class="exrow" data-action="open-day" data-date="${d}">
      <span class="exicon">${pd.type==="REST"?"😴":pd.type==="RECOVERY"?"🧘":pd.type==="OPTIONAL"?"✊":"🏋️"}</span>
      <span class="grow"><strong>${esc(DAY_NAMES[lang()][dow-1])} — ${esc(dayTitle(pd))}</strong><br>
      <span class="muted small">${fmtShort(d)} · ${items.length} ${esc(t("exercises"))} · ${completionPct(d)}%</span>
      ${dayGoal(pd)?`<br><span class="muted small">🎯 ${esc(dayGoal(pd))}</span>`:""}</span>
      ${statusPill(d)}<span class="chev">›</span></button>`;}).join("");
  return `<div class="view">
    ${headerRow(t("workouts"),t("program_title"))}
    <p class="muted small" style="margin:-6px 0 14px">${esc(t("program_sub"))} · ${esc(t("weekly_plan"))}</p>
    <div class="card">
      <div class="row between">
        <button class="iconbtn" data-action="week" data-dir="-1" aria-label="${esc(t("previous_week"))}">‹</button>
        <strong>${esc(fmtShort(dates[0]))} – ${esc(fmtShort(dates[6]))}</strong>
        <button class="iconbtn" data-action="week" data-dir="1" aria-label="${esc(t("next_week"))}">›</button>
      </div>
      <div class="cal" style="margin-top:12px">
        ${DAY_SHORT[lang()].map(d=>`<div class="dow">${esc(d)}</div>`).join("")}${cal}
      </div>
      <div class="progressbar" style="margin-top:14px"><div style="width:${wp.pct}%"></div></div>
      <p class="muted small" style="margin-top:8px">${wp.pct}% · ${wp.done}/${wp.planned} ${esc(t("workouts_completed"))}</p>
      <div class="legend">
        <span><span class="dot grey"></span>${esc(t("not_started"))}</span>
        <span><span class="dot blue"></span>${esc(t("in_progress"))}</span>
        <span><span class="dot green"></span>${esc(t("completed"))}</span>
        <span><span class="dot purple"></span>${esc(t("recovery"))}/${esc(t("rest"))}</span>
        <span><span class="dot orange"></span>${esc(t("missed"))}</span>
      </div>
    </div>
    ${dayCards}
    ${rulesHtml()}
  </div>`;
}

/* ---------- day detail + plan editing ---------- */
function viewDay(){
  const dateIso=ui.date||todayIso(),dow=dowMon(parseIso(dateIso)),pd=programDay(dow);
  const items=programItems(dow),s=sessionFor(dateIso);
  let body="";
  if(ui.editDay){
    body=`<p class="muted small">${esc(t("edit_plan_hint"))}</p>
    <div class="card">
      <label class="field"><span>${esc(t("day_name_en"))}</span>
        <input type="text" data-bind="day-title-en" value="${esc(pd.titleEn)}"></label>
      <label class="field"><span>${esc(t("day_name_ar"))}</span>
        <input type="text" data-bind="day-title-ar" value="${esc(pd.titleAr)}"></label>
      <label class="field"><span>${esc(t("day_name_fr"))}</span>
        <input type="text" data-bind="day-title-fr" value="${esc(pd.titleFr||"")}"></label>
      <label class="field"><span>${esc(t("day_type"))}</span>
        <div class="chiprow">${["WORKOUT","RECOVERY","OPTIONAL","REST"].map(v=>
          `<button class="chip ${pd.type===v?"on":""}" data-action="day-type" data-value="${v}">${esc(t(v.toLowerCase()))}</button>`).join("")}</div></label>
    </div>
    ${items.map((p,i)=>{const e=exerciseById(p.exerciseId);if(!e)return "";
      return `<div class="card" style="padding:14px">
        <div class="row"><span class="exicon">${GROUP_ICONS[e.muscleGroup]||"🏋️"}</span>
          <strong class="grow">${esc(exName(e))}</strong>
          <button class="iconbtn" aria-label="${esc(t("move_up"))}" data-action="pe-move" data-id="${esc(p.id)}" data-dir="-1" ${i===0?"disabled":""}>↑</button>
          <button class="iconbtn" aria-label="${esc(t("move_down"))}" data-action="pe-move" data-id="${esc(p.id)}" data-dir="1" ${i===items.length-1?"disabled":""}>↓</button></div>
        <div class="row" style="margin-top:10px">
          <label class="field grow"><span>${esc(t("sets"))}</span>
            <input type="number" min="1" max="10" data-bind="pe-sets" data-id="${esc(p.id)}" value="${p.sets}"></label>
          <label class="field grow"><span>${esc(t("reps"))}</span>
            <input type="text" data-bind="pe-reps" data-id="${esc(p.id)}" value="${esc(p.repsText)}"></label>
          <label class="field grow"><span>${esc(t("rest_seconds"))}</span>
            <input type="number" min="0" step="15" data-bind="pe-rest" data-id="${esc(p.id)}" value="${p.restSec}"></label>
        </div>
        <div class="row">
          <button class="btn ghost small grow" data-action="pe-replace" data-id="${esc(p.id)}">${esc(t("replace"))}</button>
          <button class="btn ghost small grow" data-action="pe-remove" data-id="${esc(p.id)}">${esc(t("remove"))}</button>
        </div></div>`;}).join("")}
    <button class="btn" data-action="pe-add">${esc(t("add_exercise"))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="custom-exercise">${esc(t("create_custom"))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="reset-plan">${esc(t("reset_plan"))}</button>`;
  }else{
    body=`<div class="card">
      <div class="bigvisual">${pd.type==="REST"?"😴":pd.type==="RECOVERY"?"🧘":"🏋️"}</div>
      <div class="row between"><h2 style="margin:0">${esc(dayTitle(pd))}</h2>${statusPill(dateIso)}</div>
      <p class="muted small">${esc(DAY_NAMES[lang()][dow-1])} · ${esc(fmtDate(dateIso))}</p>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <span class="pill">⏱ ~${estMinutes(dow)} ${esc(t("minutes_short"))}</span>
        <span class="pill">🏋️ ${items.length} ${esc(t("exercises"))}</span>
        <span class="pill">📊 ${completionPct(dateIso)}%</span>
        <span class="pill">${esc(t("level"))}</span>
      </div>
      <h3 style="margin-top:14px">🎯 ${esc(t("day_goal"))}</h3>
      <p class="muted">${esc(dayGoal(pd))}</p>
      ${pd.type!=="REST"?`<p class="muted small">⏱ ${esc(t("reserved_2h"))}</p>`:""}
      ${dow===4?`<p class="muted small">🌿 ${esc(t("thu_easy_note"))}</p>`:""}
      <div class="progressbar"><div style="width:${completionPct(dateIso)}%"></div></div>
    </div>
    ${items.map(p=>exerciseRow(p,dateIso)).join("") ||
      `<div class="card empty"><div class="big">😴</div><p>${esc(t("rest_day_text"))}</p></div>`}
    ${s&&s.status==="COMPLETED"?`<div class="card"><h3>✅ ${esc(t("completed"))} · ${esc(t("time_breakdown"))}</h3>
      ${timeBreakdownHtml(s)}
      ${s.notes?`<p class="muted small">${esc(s.notes)}</p>`:""}</div>`:""}
    ${pd.type!=="REST"&&!(s&&s.status==="COMPLETED")?`<button class="btn" data-action="start-live" data-date="${dateIso}">
      ${s&&s.status==="IN_PROGRESS"?esc(t("continue_workout")):esc(t("start_workout"))}</button>`:""}`;
  }
  return `<div class="view">
    <div class="row between" style="margin-bottom:14px">
      <button class="iconbtn" data-action="nav" data-view="workouts" aria-label="${esc(t("back"))}">‹</button>
      <h1 style="font-size:22px" class="grow">${esc(dayTitle(pd))}</h1>
      <button class="btn ghost small" data-action="toggle-edit">${ui.editDay?esc(t("done")):esc(t("edit"))}</button>
    </div>${body}</div>`;
}

/* ---------- exercise detail / tendon / library ---------- */
function viewExercise(){
  const e=exerciseById(ui.exerciseId);
  if(!e)return viewHome();
  const dow=ui.date?dowMon(parseIso(ui.date)):dowMon(new Date());
  const p=programItems(dow).find(x=>x.exerciseId===e.id);
  const last=lastSet(e.id);
  const sec=(title,body)=>body?`<div class="card"><h3>${esc(title)}</h3><p class="steps">${esc(body)}</p></div>`:"";
  return `<div class="view">
    <div class="row between" style="margin-bottom:14px">
      <button class="iconbtn" data-action="back-exercise" aria-label="${esc(t("back"))}">‹</button>
      <h1 style="font-size:21px" class="grow">${esc(exName(e))}</h1>
      <button class="iconbtn ${e.favorite?"fav":""}" data-action="fav" data-id="${esc(e.id)}"
        aria-label="${esc(t("favorite"))}">${e.favorite?"★":"☆"}</button>
    </div>
    <div class="card">
      ${exHero(e)}
      <p class="muted">${esc(exSub(e))}</p>
      ${EXERCISE_IMAGES[e.id]?`<p class="tiny muted">📷 ${esc(EXERCISE_IMAGES[e.id].credit)} · ${esc(EXERCISE_IMAGES[e.id].license)} · wger.de</p>`:""}
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <span class="pill">🎯 ${esc(exField(e,"muscles"))}</span>
        <span class="pill">🧰 ${esc(exField(e,"equipment"))}</span>
        ${p?`<span class="pill">🔁 ${esc(setsLbl(p))}</span>
             ${p.restSec?`<span class="pill">⏸ ${p.restSec}s ${esc(t("rest"))}</span>`:""}
             ${p.mode==="side"?`<span class="pill">↔️ ${esc(t("per_side"))}</span>`:""}
             ${p.mode==="duration"?`<span class="pill">⏱ ${esc(t("duration_lbl"))}</span>`:""}`:""}
        ${last?`<span class="pill green">🏆 ${toDisplay(last.weightKg)} ${unitLbl()} × ${last.reps}</span>`:""}
      </div>
      <a class="btn" style="display:block;text-align:center;text-decoration:none;margin-top:16px"
         href="${videoUrl(e)}" target="_blank" rel="noopener">▶ ${esc(t("watch_video"))}</a>
      <p class="tiny muted" style="text-align:center;margin-top:8px">${esc(t("open_video_note"))}</p>
    </div>
    ${sec(t("how_to"),exField(e,"instructions"))}
    ${sec(t("common_mistakes"),exField(e,"mistakes"))}
    ${sec(t("progression"),t("progression_text"))}
    ${sec(t("safety"),exField(e,"safety"))}
    ${e.isCustom?`<button class="btn danger" data-action="delete-custom" data-id="${esc(e.id)}">${esc(t("delete_exercise"))}</button>`:""}
  </div>`;
}
function viewTendon(){
  const list=state.exercises.filter(e=>e.isTendon);
  return `<div class="view">
    <div class="row between" style="margin-bottom:14px">
      <button class="iconbtn" data-action="nav" data-view="home" aria-label="${esc(t("back"))}">‹</button>
      <h1 style="font-size:22px" class="grow">${esc(t("tendon_grip"))}</h1></div>
    <div class="card"><h3>⚠️ ${esc(t("safety"))}</h3><p>${esc(t("tendon_safety"))}</p>
      <p class="muted small">${esc(t("tendon_progression"))}</p></div>
    ${list.map(e=>`<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}" data-from="tendon">
      ${exThumb(e)}
      <span class="grow"><strong>${esc(exName(e))}</strong><br>
      <span class="muted small">${esc(exField(e,"muscles"))}</span></span>
      <span class="chev">›</span></button>`).join("")}
  </div>`;
}
function viewLibrary(){
  const q=ui.search.trim().toLowerCase();
  const list=state.exercises.filter(e=>!q||e.nameEn.toLowerCase().includes(q)||e.nameAr.includes(q)||(e.nameFr||"").toLowerCase().includes(q));
  return `<div class="view">
    <div class="row between" style="margin-bottom:14px">
      <button class="iconbtn" data-action="nav" data-view="home" aria-label="${esc(t("back"))}">‹</button>
      <h1 style="font-size:22px" class="grow">${esc(t("library"))}</h1></div>
    <label class="field"><input type="text" id="lib-search" placeholder="${esc(t("search"))}"
      value="${esc(ui.search)}"></label>
    ${list.map(e=>`<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}" data-from="library">
      ${exThumb(e)}
      <span class="grow"><strong>${esc(exName(e))}</strong>${e.favorite?" ★":""}<br>
      <span class="muted small">${esc(groupName(e.muscleGroup))} · ${esc(exField(e,"equipment"))}</span></span>
      <span class="chev">›</span></button>`).join("")}
  </div>`;
}

/* ---------- live workout ---------- */
let liveTick=null;
function readinessNote(r){
  if(!r)return "";
  const score=(r.sleep+(4-r.soreness)+r.energy)/3;
  return t(score<=1.7?"readiness_low":score>=2.7?"readiness_high":"readiness_mid");
}
function viewLive(){
  const dateIso=ui.date||todayIso();
  if(sessionFor(dateIso)?.status==="COMPLETED")return viewDay();
  const s=ensureSession(dateIso);
  const dow=dowMon(parseIso(dateIso)),pd=programDay(dow);
  const pct=completionPct(dateIso),times=sessionTimes(s),st=s.timerState||"training";
  const remaining=s.items.filter(i=>!i.skipped&&i.sets.some(x=>!x.done&&!x.warmup));
  const lastWaiting=remaining.length>0&&remaining.every(i=>i.waitingMachine);
  const stateBtn=(state,label,icon)=>`<button class="btn ghost ${st===state?"active":""}"
    data-action="timer-state" data-state="${state}">${icon} ${esc(label)}</button>`;
  const resumeLabel=st==="searching"?t("found_it"):st==="waiting"?t("machine_free"):t("resume");
  let readinessHtml="";
  if(!s.readiness&&!ui.readinessSkipped){
    const rrow=(field,label,opts)=>`<div class="readyrow"><span class="lbl">${esc(label)}</span>
      <div class="chiprow">${opts.map(([v,l])=>`<button class="chip"
        data-action="readiness" data-field="${field}" data-value="${v}">${esc(l)}</button>`).join("")}</div></div>`;
    readinessHtml=`<div class="card"><h3>🧭 ${esc(t("readiness"))}</h3>
      <p class="muted small">${esc(t("readiness_sub"))}</p>
      ${rrow("sleep",t("sleep"),[[1,t("lvl_low")],[2,t("lvl_ok")],[3,t("lvl_great")]])}
      ${rrow("soreness",t("soreness"),[[3,t("lvl_sore")],[2,t("lvl_ok")],[1,t("lvl_fresh")]])}
      ${rrow("energy",t("energy"),[[1,t("lvl_low")],[2,t("lvl_ok")],[3,t("lvl_great")]])}
      <button class="btn ghost small" data-action="readiness-skip">${esc(t("skip_readiness"))}</button></div>`;
  }else if(s.readiness){
    readinessHtml=`<div class="card"><h3>🧭 ${esc(t("readiness"))}</h3>
      <p class="muted small" style="margin:0">${esc(readinessNote(s.readiness))}</p></div>`;
  }
  const items=s.items.map((item,ii)=>{
    const e=exerciseById(item.exerciseId);if(!e)return "";
    const p=programItems(dow).find(x=>x.exerciseId===e.id);
    const mode=p?p.mode:(e.mode||"reps");
    const sug=!item.skipped&&mode!=="duration"?smartSuggestion(e.id,p?p.repsText:"10",dateIso):null;
    const sugText=sug?(sug.kind==="weight"
      ?t("suggest_add_weight").replace("{w}",toDisplay(sug.addKg)).replace("{u}",unitLbl())
      :t(sug.kind==="rep"?"suggest_add_rep":"suggest_repeat")):"";
    const rows=item.sets.map((x,si)=>`<div class="setrow">
      <span class="setnum">${x.warmup?"🔥":si+1-item.sets.slice(0,si).filter(y=>y.warmup).length}</span>
      ${mode==="duration"&&e.id!=="farmers_carry"?"":`<input type="number" inputmode="decimal" min="0" step="0.5" aria-label="${esc(t("weight"))} ${unitLbl()}"
        data-bind="set-weight" data-item="${ii}" data-set="${si}" value="${x.weightKg?toDisplay(x.weightKg):""}" placeholder="${unitLbl()}">`}
      ${mode==="duration"
        ?`<input type="number" inputmode="numeric" min="0" aria-label="${esc(t("duration_lbl"))} ${esc(t("seconds_short"))}"
          data-bind="set-duration" data-item="${ii}" data-set="${si}" value="${x.durationSec||""}" placeholder="${esc(t("seconds_short"))}">`
        :`<input type="number" inputmode="numeric" min="0" aria-label="${esc(mode==="side"?t("reps_per_side"):t("reps"))}"
          data-bind="set-reps" data-item="${ii}" data-set="${si}" value="${x.reps||""}" placeholder="${esc(mode==="side"?t("per_side"):t("reps"))}">`}
      <button class="checkbtn ${x.done?"done":""}" data-action="set-done" data-item="${ii}" data-set="${si}"
        aria-label="${esc(t("mark_complete"))}">${x.done?"✓":"○"}</button>
      <button class="iconbtn" style="width:34px;height:34px" data-action="set-remove"
        data-item="${ii}" data-set="${si}" aria-label="${esc(t("remove_set"))}">−</button>
    </div>${x.done&&!x.warmup?`<div class="effortrow"><span class="lbl">${esc(t("effort"))}</span>
      ${["easy","good","hard"].map(v=>`<button class="effortchip ${x.effort===v?"on":""}"
        data-action="set-effort" data-item="${ii}" data-set="${si}" data-value="${v}">${esc(t("effort_"+v))}</button>`).join("")}
    </div>`:""}`).join("");
    const isBarbell=/barbell|bar\b/i.test(e.equipmentEn)||e.id==="bench_press"||e.id==="squat";
    return `<div class="card" style="${item.skipped?"opacity:.55":""}">
      <div class="row">
        ${exThumb(e)}
        <div class="grow"><strong>${esc(exName(e))}</strong>
          ${item.waitingMachine?`<br><span class="badge-wait">⏳ ${esc(t("waiting_machine_badge"))}</span>`:""}<br>
          <span class="muted small">${p?esc(setsLbl(p))+(p.restSec?" · "+p.restSec+"s "+esc(t("rest")):""):esc(groupName(e.muscleGroup))}</span></div>
        <button class="iconbtn" aria-label="${esc(exName(e))}" data-action="open-exercise" data-id="${esc(e.id)}" data-from="live" data-date="${dateIso}">ⓘ</button>
      </div>
      ${sug?`<div class="suggest"><span class="grow">💡 <strong>${esc(t("smart_suggestion"))}:</strong> ${esc(sugText)}</span>
        ${sug.kind==="weight"?`<button class="btn small" data-action="apply-suggestion"
          data-item="${ii}" data-weight="${sug.weightKg}">${esc(t("apply"))} ${toDisplay(sug.weightKg)} ${unitLbl()}</button>`:""}</div>`:""}
      ${item.skipped?`<p class="muted" style="margin-top:10px">${esc(t("skipped"))}</p>`:
        `<div class="row muted tiny" style="margin:12px 0 6px">
           <span style="width:34px;text-align:center">#</span>
           ${mode==="duration"&&e.id!=="farmers_carry"?"":`<span class="grow" style="text-align:center">${esc(t("weight"))} (${unitLbl()})</span>`}
           <span class="grow" style="text-align:center">${esc(mode==="duration"?t("duration_lbl")+" ("+t("seconds_short")+")":mode==="side"?t("reps_per_side"):t("reps"))}</span>
           <span style="width:44px"></span><span style="width:34px"></span></div>${rows}`}
      <div class="row" style="margin-top:8px;flex-wrap:wrap">
        ${item.skipped
          ?`<button class="btn ghost small grow" data-action="item-skip" data-item="${ii}">${esc(t("resume_exercise"))}</button>`
          :`<button class="btn ghost small grow" data-action="set-add" data-item="${ii}">+ ${esc(t("add_set"))}</button>
            ${p&&!p.restSec?"":`<button class="btn ghost small grow" data-action="rest-open" data-sec="${p?p.restSec:state.prefs.restDefaultSec}">⏸ ${esc(t("rest_timer"))}</button>`}
            <button class="btn ghost small grow" data-action="item-searching" data-item="${ii}">🔍 ${esc(t("searching_btn"))}</button>
            <button class="btn ghost small grow" data-action="item-busy" data-item="${ii}">⏳ ${esc(t("machine_busy_btn"))}</button>
            <button class="btn ghost small grow" data-action="item-skip" data-item="${ii}">${esc(t("skip"))}</button>`}
      </div>
      ${!item.skipped?`<div class="row" style="margin-top:8px;flex-wrap:wrap">
        ${mode==="duration"?"":`<button class="btn ghost small grow" data-action="warmup-open" data-item="${ii}">🔥 ${esc(t("warmup_generator"))}</button>`}
        ${isBarbell?`<button class="btn ghost small grow" data-action="plate-open" data-item="${ii}">🧮 ${esc(t("plate_calculator"))}</button>`:""}
        <button class="btn ghost small grow" data-action="alternatives-open" data-item="${ii}">🔁 ${esc(t("alternatives"))}</button>
      </div>`:""}
    </div>`;
  }).join("");
  return `<div class="view">
    <div class="row between" style="margin-bottom:14px">
      <button class="iconbtn" data-action="open-day" data-date="${dateIso}" aria-label="${esc(t("back"))}">‹</button>
      <h1 style="font-size:22px" class="grow">${esc(pd?dayTitle(pd):"")}</h1>
      ${statusPill(dateIso)}</div>
    ${lastWaiting?`<div class="banner">⏳ <span>${esc(t("last_one_reminder"))}
      <strong>${esc(remaining.map(i=>exName(exerciseById(i.exerciseId))).join("، "))}</strong></span></div>`:""}
    <div class="card" style="text-align:center">
      <span class="statepill ${st}"><span class="pulse"></span>${esc(t("state_"+st))}</span>
      <div class="muted small" style="margin-top:8px">${esc(t("training_time_lbl"))}</div>
      <div id="live-clock" style="font-size:46px;font-weight:900;font-variant-numeric:tabular-nums;line-height:1.1">${fmtDur(times.training)}</div>
      <div class="timegrid">
        <div class="stat"><div class="num" id="t-total">${fmtDur(times.total)}</div><div class="lbl">${esc(t("total_time"))}</div></div>
        <div class="stat"><div class="num" id="t-searching">${fmtDur(times.searching)}</div><div class="lbl">🔍 ${esc(t("searching_time"))}</div></div>
        <div class="stat"><div class="num" id="t-waiting">${fmtDur(times.waiting)}</div><div class="lbl">⏳ ${esc(t("waiting_time"))}</div></div>
      </div>
      <div class="progressbar"><div style="width:${pct}%"></div></div>
      <p class="muted small" style="margin:8px 0">${pct}% ${esc(t("completed"))} · ${esc(t("motivation_2"))}</p>
      ${st==="training"
        ?`<div class="statebtns">
            ${stateBtn("paused",t("pause"),"⏸")}
            ${stateBtn("searching",t("searching_btn"),"🔍")}
            ${stateBtn("waiting",t("machine_busy_btn"),"⏳")}
          </div>`
        :`<button class="btn" data-action="timer-state" data-state="training">▶ ${esc(resumeLabel)}</button>
          <div class="statebtns" style="margin-top:8px">
            ${stateBtn("paused",t("pause"),"⏸")}
            ${stateBtn("searching",t("searching_btn"),"🔍")}
            ${stateBtn("waiting",t("machine_busy_btn"),"⏳")}
          </div>`}
    </div>
    ${readinessHtml}
    ${items||`<div class="card empty"><p>${esc(t("rest_day_text"))}</p></div>`}
    <div class="card">
      <label class="field" style="margin:0"><span>${esc(t("notes"))}</span>
        <textarea rows="2" data-bind="session-notes" placeholder="${esc(t("notes_hint"))}">${esc(s.notes||"")}</textarea></label>
    </div>
    <button class="btn" data-action="finish-open">🏁 ${esc(t("finish_workout"))}</button>
  </div>`;
}
function startLiveTick(){
  clearInterval(liveTick);
  if(ui.view!=="live")return;
  liveTick=setInterval(()=>{
    if(document.hidden)return;
    const s=sessionFor(ui.date);if(!s)return;
    const times=sessionTimes(s);
    const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=fmtDur(v);};
    set("live-clock",times.training);set("t-total",times.total);
    set("t-searching",times.searching);set("t-waiting",times.waiting);
  },500);
}
function busySheet(itemIdx){
  const s=sessionFor(ui.date),item=s.items[itemIdx],e=exerciseById(item.exerciseId);
  openSheet(`<h2 style="margin-top:0">⏳ ${esc(t("busy_sheet_title"))}</h2>
    <p><strong>${esc(exName(e))}</strong></p><p class="muted">${esc(t("busy_sheet_text"))}</p>
    <button class="btn" data-action="busy-next" data-item="${itemIdx}">🔁 ${esc(t("do_next_come_back"))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="alternatives-open" data-item="${itemIdx}">💪 ${esc(t("swap_alternative"))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="sheet-close">${esc(t("wait_here"))}</button>`);
}
function alternativesSheet(itemIdx){
  const s=sessionFor(ui.date),item=s.items[itemIdx],e=exerciseById(item.exerciseId);
  const alts=state.exercises.filter(x=>x.id!==e.id&&x.muscleGroup===e.muscleGroup);
  openSheet(`<h2 style="margin-top:0">🔁 ${esc(t("alternatives"))}</h2>
    <p class="muted small">${esc(exName(e))} · ${esc(groupName(e.muscleGroup))}</p>
    ${alts.length?alts.map(x=>`<button class="exrow" data-action="swap-exercise"
      data-item="${itemIdx}" data-id="${x.id}">${exThumb(x)}
      <span class="grow"><strong>${esc(exName(x))}</strong><br>
      <span class="muted small">${esc(exField(x,"equipment"))}</span></span>
      <span class="chev">›</span></button>`).join("")
      :`<div class="empty"><p>${esc(t("no_alternatives"))}</p></div>`}`);
}
function warmupSheet(itemIdx){
  const s=sessionFor(ui.date),item=s.items[itemIdx],e=exerciseById(item.exerciseId);
  const working=Math.max(0,...item.sets.filter(x=>!x.warmup).map(x=>x.weightKg));
  const ramp=warmupRamp(working);
  openSheet(`<h2 style="margin-top:0">🔥 ${esc(t("warmup_title"))}</h2>
    <p class="muted small">${esc(exName(e))} — ${esc(t("warmup_text"))}</p>
    ${ramp.map((x,i)=>`<div class="platerow"><span>${esc(t("warmup_set"))} ${i+1}</span>
      <strong>${toDisplay(x.weightKg)} ${unitLbl()} × ${x.reps}</strong></div>`).join("")}
    <button class="btn" style="margin-top:14px" data-action="warmup-apply" data-item="${itemIdx}">${esc(t("add_warmups"))}</button>`);
}
function plateSheet(itemIdx){
  const s=sessionFor(ui.date),item=s.items[itemIdx];
  const target=Math.max(20,...item.sets.map(x=>x.weightKg));
  const calc=plateCalc(target,20);
  openSheet(`<h2 style="margin-top:0">🧮 ${esc(t("plate_calculator"))}</h2>
    <div class="row">
      <label class="field grow"><span>${esc(t("plate_target"))} (${unitLbl()})</span>
        <input type="number" id="plate-target" min="0" step="2.5" value="${toDisplay(target)}"></label>
      <label class="field grow"><span>${esc(t("bar_weight"))} (${unitLbl()})</span>
        <input type="number" id="plate-bar" min="0" step="2.5" value="${toDisplay(20)}"></label>
    </div>
    <div id="plate-result">${plateResultHtml(calc)}</div>`);
  const upd=()=>{
    const tv=fromDisplay(Number(document.getElementById("plate-target").value)||0);
    const bv=fromDisplay(Number(document.getElementById("plate-bar").value)||20);
    document.getElementById("plate-result").innerHTML=plateResultHtml(plateCalc(tv,bv));
  };
  document.getElementById("plate-target").addEventListener("input",upd);
  document.getElementById("plate-bar").addEventListener("input",upd);
}
function plateResultHtml(calc){
  return `<h3>${esc(t("plates_each_side"))}</h3>
    ${calc.perSide.length?calc.perSide.map(x=>`<div class="platerow">
      <span>${toDisplay(x.plate)} ${unitLbl()}</span><strong>× ${x.count}</strong></div>`).join("")
      :`<p class="muted">${esc(t("bar_weight"))}</p>`}
    <p class="muted small" style="margin-top:10px">${esc(t("plate_remainder"))}:
      <strong>${toDisplay(calc.loadedKg)} ${unitLbl()}</strong></p>`;
}

/* ---------- rest timer ---------- */
const rest={total:90,left:90,running:false,endAt:0,tick:null,prevState:null};
function openRest(sec){
  const sess=ui.view==="live"?sessionFor(ui.date):null;
  if(sess&&sess.timerState!=="resting"){rest.prevState=sess.timerState;setTimerState(sess,"resting");}
  rest.total=rest.left=Math.max(5,sec||state.prefs.restDefaultSec);
  rest.running=true;rest.endAt=Date.now()+rest.left*1000;
  drawRest();clearInterval(rest.tick);
  rest.tick=setInterval(()=>{
    if(!rest.running)return;
    rest.left=Math.max(0,Math.round((rest.endAt-Date.now())/1000));
    drawRest();
    if(rest.left<=0){clearInterval(rest.tick);rest.running=false;
      buzz([200,100,200,100,400]);beep();
      if(state.prefs.notifications)notify(t("rest_done"),t("rest_done_body"));
      toast(t("rest_done"));}
  },250);
}
function drawRest(){
  const root=document.getElementById("sheet-root");
  if(!root.querySelector("#rest-num")){root.innerHTML=restSheetHtml();}
  const num=root.querySelector("#rest-num"),bar=root.querySelector("#rest-bar"),
        btn=root.querySelector("#rest-toggle");
  if(num)num.textContent=fmtDur(rest.left);
  if(bar){const C=2*Math.PI*84;bar.style.strokeDasharray=C;
    bar.style.strokeDashoffset=C*(1-(rest.total?rest.left/rest.total:0));}
  if(btn)btn.textContent=rest.running?"⏸ "+t("pause"):"▶ "+t("resume");
}
function restSheetHtml(){
  return `<div class="sheet-back" data-action="sheet-back"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(t("rest_timer"))}">
    <div class="grab"></div>
    <h2 style="text-align:center;margin-top:0">${esc(t("rest_timer"))}</h2>
    <div class="timerwrap">
      <svg width="200" height="200" viewBox="0 0 200 200">
        <defs><linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#8BD8FF"/><stop offset="1" stop-color="#765BFF"/></linearGradient></defs>
        <circle class="ring track" cx="100" cy="100" r="84" fill="none" stroke-width="13"/>
        <circle id="rest-bar" class="ring bar" cx="100" cy="100" r="84" fill="none" stroke-width="13"
          transform="rotate(-90 100 100)"/>
      </svg>
      <div class="timernum" id="rest-num">${fmtDur(rest.left)}</div>
    </div>
    <div class="chiprow" style="justify-content:center">
      ${[60,90,120,180].map(v=>`<button class="chip ${rest.total===v?"on":""}" data-action="rest-preset" data-sec="${v}">${v}s</button>`).join("")}
    </div>
    <div class="row">
      <input type="number" id="rest-custom" min="5" max="1800" placeholder="${esc(t("custom_seconds"))}" class="grow">
      <button class="btn ghost small" data-action="rest-custom-set">${esc(t("set"))}</button>
    </div>
    <div class="row" style="margin-top:14px">
      <button class="btn grow" id="rest-toggle" data-action="rest-toggle">${rest.running?"⏸ "+esc(t("pause")):"▶ "+esc(t("resume"))}</button>
      <button class="btn ghost grow" data-action="rest-reset">${esc(t("reset"))}</button>
      <button class="btn ghost grow" data-action="sheet-close">${esc(t("skip"))}</button>
    </div></div></div>`;
}

/* ---------- progress ---------- */
function viewProgress(){
  const range=ui.progressRange,st=statsFor(range),prs=personalRecords();
  if(!ui.prExercise&&prs.length)ui.prExercise=prs[0].exerciseId;
  const hist=ui.prExercise?weightHistory(ui.prExercise):[];
  // bar chart buckets
  let bars="",labels=[];
  if(range==="week"){
    const dates=weekDates(0);
    bars=dates.map(d=>{const s=sessionFor(d);if(!s)return 0;
      return s.items.reduce((a,i)=>a+i.sets.filter(x=>x.done&&!x.warmup).length,0);});
    labels=DAY_SHORT[lang()];
  }else{
    const n=range==="month"?5:range==="year"?12:8,step=range==="month"?7:range==="year"?30:7;
    bars=Array.from({length:n},(_,i)=>{
      const end=addDays(new Date(),-(n-1-i)*step),start=addDays(end,-(step-1));
      return Object.values(state.sessions).filter(s=>s.date>=iso(start)&&s.date<=iso(end))
        .reduce((a,s)=>a+s.items.reduce((x,i)=>x+i.sets.filter(y=>y.done&&!y.warmup).length,0),0);});
    labels=bars.map((_,i)=>String(i+1));
  }
  const segs=Object.entries(st.muscle).sort((a,b)=>b[1]-a[1])
    .map(([g,v])=>({label:g,value:v,color:GROUP_COLORS[g]||"#A9BBD8"}));
  const segBtn=(v,l)=>`<button class="${range===v?"on":""}" aria-pressed="${range===v}" data-action="range" data-value="${v}">${esc(l)}</button>`;
  return `<div class="view">
    ${headerRow(t("progress"),t("progress_sub"))}
    <div class="seg" data-pill="progress"><span class="seg-pill"></span>${segBtn("week",t("week"))}${segBtn("month",t("month"))}${segBtn("year",t("year"))}${segBtn("all",t("all_time"))}</div>
    <div class="card" style="margin-top:14px">
      <h3>${esc(t("weekly_summary"))}</h3>
      <div class="statgrid">
        <div class="stat"><div class="num">${st.done}</div><div class="lbl">${esc(t("completed"))}</div></div>
        <div class="stat"><div class="num">${st.incomplete}</div><div class="lbl">${esc(t("incomplete"))}</div></div>
        <div class="stat"><div class="num">${fmtDurLong(st.duration)}</div><div class="lbl">${esc(t("duration"))}</div></div>
        <div class="stat"><div class="num">${st.exercises}</div><div class="lbl">${esc(t("exercises_done"))}</div></div>
        <div class="stat"><div class="num">${st.sets}</div><div class="lbl">${esc(t("sets_done"))}</div></div>
        <div class="stat"><div class="num" style="font-size:16px;padding-top:4px">${st.mostTrained?esc(groupName(st.mostTrained)):"—"}</div>
          <div class="lbl">${esc(t("most_trained"))}</div></div>
      </div>
      <p class="muted small" style="margin-top:10px">${esc(t("motivation_3"))}</p>
      ${(st.searching||st.waiting)?`<p class="muted small">🔍 ${esc(t("searching_time"))}: ${fmtDurLong(st.searching)}
        · ⏳ ${esc(t("waiting_time"))}: ${fmtDurLong(st.waiting)}</p>`:""}
      ${(st.effort.easy+st.effort.good+st.effort.hard)?`<p class="muted small">${esc(t("effort_summary"))}:
        🟢 ${st.effort.easy} ${esc(t("effort_easy"))} · 🔵 ${st.effort.good} ${esc(t("effort_good"))}
        · 🔴 ${st.effort.hard} ${esc(t("effort_hard"))}</p>`:""}
    </div>
    <div class="card"><h3>${esc(t("activity"))} · ${esc(t("sets_done"))}</h3>
      ${bars.some(v=>v>0)?barChart(bars,labels):
        `<div class="empty"><div class="big">📊</div><p>${esc(t("no_data_yet"))}</p></div>`}
    </div>
    <div class="card"><h3>${esc(t("muscle_focus"))}</h3>
      ${segs.length?`<div class="row">${donut(segs)}
        <div class="grow">${segs.map(s=>`<div class="row" style="margin-bottom:6px">
          <span class="dot" style="background:${s.color}"></span>
          <span class="grow">${esc(groupName(s.label))}</span><strong>${s.value}</strong></div>`).join("")}</div></div>`
        :`<div class="empty"><p>${esc(t("no_data_yet"))}</p></div>`}
    </div>
    <div class="card"><h3>${esc(t("strength_progress"))}</h3>
      ${prs.length?`<div class="chiprow">${prs.map(p=>{const e=exerciseById(p.exerciseId);
          return e?`<button class="chip ${ui.prExercise===p.exerciseId?"on":""}"
            data-action="pr-select" data-id="${esc(p.exerciseId)}">${esc(exName(e))}</button>`:"";}).join("")}</div>
        ${hist.length>=2?lineChart(hist):`<div class="empty"><p>${esc(t("need_two_sessions"))}</p></div>`}`
        :`<div class="empty"><div class="big">🏆</div><p>${esc(t("no_data_yet"))}</p></div>`}
    </div>
    <h2>${esc(t("recent_sessions"))}</h2>
    ${(()=>{const hist=Object.values(state.sessions).filter(x=>x.status==="COMPLETED")
        .sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
      return hist.length?hist.map(x=>{const pd2=programDay(dowMon(parseIso(x.date)));
        return `<button class="exrow" data-action="open-day" data-date="${x.date}">
          <span class="exicon">✅</span><span class="grow"><strong>${esc(pd2?dayTitle(pd2):x.date)}</strong><br>
          <span class="muted small">${esc(fmtShort(x.date))} · 🏋️ ${fmtDur(sessionTimes(x).training)}
          · 🔍 ${fmtDur(sessionTimes(x).searching)} · ⏳ ${fmtDur(sessionTimes(x).waiting)}</span></span>
          <span class="chev">›</span></button>`;}).join("")
        :`<div class="card empty"><p>${esc(t("no_data_yet"))}</p></div>`;})()}
    <h2>${esc(t("personal_records"))}</h2>
    ${prs.length?prs.map(p=>{const e=exerciseById(p.exerciseId);if(!e)return "";
      return `<button class="exrow" data-action="open-exercise" data-id="${esc(e.id)}" data-from="progress">
        <span class="exicon">🏆</span>
        <span class="grow"><strong>${esc(exName(e))}</strong><br>
        <span class="muted small">${esc(fmtShort(p.date))}</span></span>
        <strong>${toDisplay(p.weightKg)} ${unitLbl()} × ${p.reps}</strong><span class="chev">›</span></button>`;}).join("")
      :`<div class="card empty"><p>${esc(t("no_data_yet"))}</p></div>`}
  </div>`;
}

/* ---------- profile / settings ---------- */
function switchRow(label,sub,key){
  return `<div class="settingrow"><div class="grow"><strong>${esc(label)}</strong>
    ${sub?`<br><span class="muted small">${esc(sub)}</span>`:""}</div>
    <label class="switch"><input type="checkbox" data-bind="pref-bool" data-key="${key}"
      ${state.prefs[key]?"checked":""}><span class="track"></span></label></div>`;
}
function viewProfile(){
  const p=state.prefs;
  const chips=(field,opts)=>`<div class="chiprow">${opts.map(([v,l])=>
    `<button class="chip ${String(p[field])===String(v)?"on":""}" aria-pressed="${String(p[field])===String(v)}" data-action="pref-set"
      data-field="${field}" data-value="${v}">${esc(l)}</button>`).join("")}</div>`;
  const perm=("Notification"in window)?Notification.permission:"unsupported";
  return `<div class="view">
    ${headerRow(t("profile"),"NG7 FITNESS · Final Program")}
    <div class="card">
      <div class="row"><div class="avatar" style="width:64px;height:64px;font-size:28px">
        ${esc((p.name||"N").trim().charAt(0).toUpperCase()||"N")}</div>
        <label class="field grow" style="margin:0"><span>${esc(t("your_name"))}</span>
          <input type="text" data-bind="pref-name" value="${esc(p.name)}" placeholder="Nabil"></label></div>
    </div>
    <div class="card">
      <label class="field"><span>${esc(t("language"))}</span>
        ${chips("language",[["ar","العربية"],["en","English"],["fr","Français"]])}</label>
      <label class="field"><span>${esc(t("units"))}</span>
        ${chips("units",[["kg",t("kg")],["lb",t("lb")]])}</label>
      <label class="field"><span>${esc(t("experience"))}</span>
        ${chips("experience",[["beginner",t("beginner")],["intermediate",t("intermediate")],["advanced",t("advanced")]])}</label>
      <label class="field"><span>${esc(t("primary_goal"))}</span>
        ${chips("goal",[["strength",t("goal_strength")],["muscle",t("goal_muscle")],
          ["boxing",t("goal_boxing")],["general",t("goal_general")]])}</label>
      <label class="field"><span>${esc(t("weekly_goal"))}</span>
        ${chips("weeklyGoal",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]])}</label>
      <label class="field" style="margin:0"><span>${esc(t("rest_default"))}</span>
        ${chips("restDefaultSec",[[60,"60s"],[90,"90s"],[120,"120s"],[180,"180s"]])}</label>
    </div>
    <div class="card">
      <h3>🔔 ${esc(t("notifications"))}</h3>
      ${switchRow(t("workout_reminders"),t("reminder_limit"),"notifications")}
      <div class="settingrow"><div class="grow"><strong>${esc(t("reminder_time"))}</strong></div>
        <input type="time" style="width:130px" data-bind="reminder-time"
          value="${pad(p.reminderHour)}:${pad(p.reminderMinute)}"></div>
      <label class="field" style="margin-top:10px"><span>${esc(t("reminder_days"))}</span>
        <div class="chiprow">${DAY_SHORT[lang()].map((d,i)=>
          `<button class="chip ${p.reminderDays.includes(i+1)?"on":""}" aria-pressed="${p.reminderDays.includes(i+1)}"
            data-action="reminder-day" data-day="${i+1}">${esc(d)}</button>`).join("")}</div></label>
      <p class="muted small">${esc(t("notif_permission"))}: ${esc(t("perm_"+perm))}</p>
      ${perm!=="granted"?`<button class="btn ghost" data-action="notif-enable">${esc(t("enable_notifications"))}</button>`:""}
      <button class="btn ghost" style="margin-top:10px" data-action="notif-test">${esc(t("test_notification"))}</button>
      ${deferredInstall?`<button class="btn" style="margin-top:10px" data-action="install">${esc(t("install_app"))}</button>`:""}
    </div>
    <div class="card">
      <h3>${esc(t("preferences"))}</h3>
      ${switchRow(t("vibration"),"", "vibration")}
      ${switchRow(t("sound"),"", "sound")}
      ${switchRow(t("haptics"),"", "haptics")}
    </div>
    <div class="card">
      <h3>${esc(t("your_data"))}</h3>
      <p class="muted small">${esc(t("data_local"))}</p>
      <button class="btn ghost" data-action="export">${esc(t("export_data"))}</button>
      <label class="btn ghost" style="display:block;text-align:center;margin-top:10px;cursor:pointer">
        ${esc(t("import_data"))}
        <input type="file" accept="application/json,.json" data-bind="import-file" hidden></label>
      <button class="btn ghost" style="margin-top:10px" data-action="reset-plan">${esc(t("reset_plan"))}</button>
      <button class="btn danger" style="margin-top:10px" data-action="delete-open">${esc(t("delete_data"))}</button>
    </div>
    <div class="card"><h3>✨ ${esc(t("program_title"))}</h3><p class="muted small">${esc(t("v4_new"))}</p>
      <h3 style="margin-top:12px">${esc(t("credits"))}</h3>
      <p class="muted small">${esc(t("image_credit"))}</p></div>
    <p class="tiny muted" style="text-align:center">NG7 FITNESS · ${esc(t("tagline"))}</p>
  </div>`;
}

/* ---------- sheets ---------- */
function openSheet(html){
  document.getElementById("sheet-root").innerHTML=
    `<div class="sheet-back" data-action="sheet-back"><div class="sheet" role="dialog" aria-modal="true" aria-label="NG7 FITNESS">
      <div class="grab"></div>${html}</div></div>`;
}
function closeSheet(){clearInterval(rest.tick);rest.running=false;
  document.getElementById("sheet-root").innerHTML="";
  const sess=ui.view==="live"?sessionFor(ui.date):null;
  if(sess&&sess.timerState==="resting"){
    setTimerState(sess,rest.prevState&&rest.prevState!=="resting"?rest.prevState:"training");
    rest.prevState=null;render();}}
function pickerSheet(mode,peId){
  ui.pickerFor={mode,peId};
  openSheet(`<h2 style="margin-top:0">${esc(t(mode==="replace"?"replace_exercise":"add_exercise"))}</h2>
    <label class="field"><input type="text" id="pick-search" placeholder="${esc(t("search"))}"></label>
    <div id="pick-list">${pickerList("")}</div>`);
  const inp=document.getElementById("pick-search");
  inp.addEventListener("input",()=>{
    document.getElementById("pick-list").innerHTML=pickerList(inp.value);});
}
function pickerList(q){
  q=q.trim().toLowerCase();
  return state.exercises.filter(e=>!q||e.nameEn.toLowerCase().includes(q)||e.nameAr.includes(q)||(e.nameFr||"").toLowerCase().includes(q))
    .map(e=>`<button class="exrow" data-action="pick" data-id="${esc(e.id)}">
      ${exThumb(e)}
      <span class="grow"><strong>${esc(exName(e))}</strong><br>
      <span class="muted small">${esc(groupName(e.muscleGroup))}</span></span>
      <span class="chev">›</span></button>`).join("");
}
function customSheet(){
  openSheet(`<h2 style="margin-top:0">${esc(t("create_custom"))}</h2>
    <label class="field"><span>${esc(t("exercise_name_en"))}</span><input type="text" id="ce-en"></label>
    <label class="field"><span>${esc(t("exercise_name_ar"))}</span><input type="text" id="ce-ar"></label>
    <label class="field"><span>${esc(t("exercise_name_fr"))}</span><input type="text" id="ce-fr"></label>
    <label class="field"><span>${esc(t("muscle_group"))}</span>
      <select id="ce-group">${Object.keys(GROUP_COLORS).map(g=>
        `<option value="${g}">${esc(groupName(g))}</option>`).join("")}</select></label>
    <label class="field"><span>${esc(t("equipment"))}</span><input type="text" id="ce-equip"></label>
    <label class="field"><span>${esc(t("how_to"))}</span><textarea id="ce-how" rows="3"></textarea></label>
    <button class="btn" data-action="custom-save">${esc(t("save"))}</button>`);
}
function confirmSheet(title,body,action,danger=true){
  openSheet(`<h2 style="margin-top:0">${esc(title)}</h2><p class="muted">${esc(body)}</p>
    <button class="btn ${danger?"danger":""}" data-action="${action}">${esc(t("confirm"))}</button>
    <button class="btn ghost" style="margin-top:10px" data-action="sheet-close">${esc(t("cancel"))}</button>`);
}
function celebrateSheet(newPrs,weeklyGoalHit,sess){
  buzz([120,60,120,60,260]);beep();
  openSheet(`<div class="celebrate"><div class="burst">🎉</div>
    <h2>${esc(t("workout_complete"))}</h2><p>${esc(t("celebrate_text"))}</p>
    ${sess?`<h3 style="text-align:start">${esc(t("time_breakdown"))}</h3>${timeBreakdownHtml(sess)}`:""}
    ${newPrs.length?`<p><strong>🏆 ${esc(t("new_pr"))}:</strong><br>${newPrs.map(p=>{
      const e=exerciseById(p.exerciseId);
      return esc(e?exName(e):"")+" — "+toDisplay(p.weightKg)+" "+unitLbl()+" × "+p.reps;}).join("<br>")}</p>`:""}
    ${weeklyGoalHit?`<p><strong>🔥 ${esc(t("weekly_goal_hit"))}</strong></p>`:""}
    <button class="btn" data-action="sheet-close">${esc(t("great"))}</button></div>`);
}

/* ---------- finish workout ---------- */
function finishWorkout(){
  const dateIso=ui.date,s=sessionFor(dateIso);if(!s)return;
  const before=personalRecords();
  const beforeMap=Object.fromEntries(before.map(p=>[p.exerciseId,p.weightKg]));
  const times=sessionTimes(s);
  s.timeBuckets={training:times.training,searching:times.searching,waiting:times.waiting,
    paused:times.paused,resting:times.resting};
  s.durationSec=times.training;s.runningSince=null;s.timerSince=null;s.timerState="done";
  s.status="COMPLETED";s.finishedAt=Date.now();save();
  const newPrs=personalRecords().filter(p=>
    s.items.some(i=>i.exerciseId===p.exerciseId&&i.sets.some(x=>x.done&&x.weightKg===p.weightKg))&&
    (beforeMap[p.exerciseId]===undefined||p.weightKg>beforeMap[p.exerciseId]));
  const wp=weekProgress(0);
  const goalHit=wp.done>=state.prefs.weeklyGoal;
  if(state.prefs.notifications)notify(t("workout_complete"),t("celebrate_text"));
  ui.view="day";render();
  celebrateSheet(newPrs,goalHit,s);
}

/* ---------- render ---------- */
const NAV=[["home","🏠"],["workouts","📅"],["progress","📊"],["profile","👤"]];
function render(){
  document.documentElement.lang=lang();
  document.documentElement.dir=lang()==="ar"?"rtl":"ltr";
  const app=document.getElementById("app"),nav=document.getElementById("bottomnav");
  if(!state.prefs.onboarded){app.innerHTML=viewOnboarding();nav.hidden=true;return;}
  const views={home:viewHome,workouts:viewWorkouts,day:viewDay,exercise:viewExercise,
    live:viewLive,tendon:viewTendon,library:viewLibrary,progress:viewProgress,profile:viewProfile};
  app.innerHTML=(views[ui.view]||viewHome)();
  nav.hidden=false;
  renderNav(nav);
  positionPills();
  document.querySelectorAll("[data-pill]").forEach(attachSegDrag);
  startLiveTick();
  const ls=document.getElementById("lib-search");
  if(ls)ls.addEventListener("input",()=>{ui.search=ls.value;
    const pos=ls.selectionStart;render();
    const n=document.getElementById("lib-search");if(n){n.focus();n.setSelectionRange(pos,pos);}});
}
function go(view,opts={}){Object.assign(ui,{view,...opts});window.scrollTo({top:0});render();}
/* Liquid Glass sliding pill: geometry from the real button box, so RTL just works. */
function pillGeo(btn){return{x:btn.offsetLeft,w:btn.offsetWidth};}
function navViewFor(view){
  return {day:"workouts",live:"workouts",exercise:"workouts",
    tendon:"home",library:"home"}[view]||view;
}
function movePill(pill,btn){
  if(!pill||!btn)return;
  const g=pillGeo(btn);
  pill.style.width=g.w+"px";
  pill.style.transform=`translateX(${g.x}px)`;
  pill._geo=g;
}
let navLang=null;
function renderNav(nav){
  if(!nav.querySelector(".nav-pill")||navLang!==lang()){
    navLang=lang();
    nav.innerHTML=`<span class="nav-pill"></span>`+NAV.map(([v,ic])=>
      `<button data-action="nav" data-view="${v}"><span class="ic">${ic}</span>${esc(t(v))}</button>`).join("");
  }
  const active=navViewFor(ui.view);
  nav.querySelectorAll("button").forEach(b=>{
    const on=b.dataset.view===active;
    b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
  attachNavDrag(nav);
}
/* Draggable bottom-menu pill (like the NG7 dock): press ANYWHERE on the
   menu and the glass pill glides under the finger, then follows it 1:1
   left/right with a subtle liquid stretch; tabs do not switch while
   passing over them — on release it settles directly (no rebound) onto
   the nearest tab and opens it. Geometry comes from real button boxes
   (offsetLeft) plus the finger's position inside the nav, so RTL and LTR
   behave identically. Pure helpers first for the regression suite. */
function clampNavDrag(x,min,max){return Math.min(max,Math.max(min,x));}
function navNearestIndex(centers,x){
  let best=0,bd=Infinity;
  centers.forEach((c,i)=>{const d=Math.abs(c-x);if(d<bd){bd=d;best=i;}});
  return best;
}
function navDragRelease(centers,pillCenter,activeIndex){
  const index=navNearestIndex(centers,pillCenter);
  return{index,changed:index!==activeIndex};
}
/* Pill x that centers the pill under the finger, clamped inside the menu.
   This is the grab fix: wherever he presses, the pill comes to his finger
   instead of staying on the active tab and only offsetting by the drag. */
function navFingerX(geo,width,fingerX){
  const min=Math.min(...geo.map(g=>g.x)),max=Math.max(...geo.map(g=>g.x));
  return clampNavDrag(fingerX-width/2,min,max);
}
function navDragStretch(velocity,reduced){
  if(reduced)return{x:1,y:1};
  const s=Math.min(.14,Math.abs(velocity)*.09);
  return{x:Number((1+s).toFixed(3)),y:Number((1-s*.55).toFixed(3))};
}
function navDragStep(current,target,reduced){
  /* Glide-to-finger on press: fast direct approach, no overshoot. */
  return reduced?target:current+(target-current)*.45;
}
let navDrag=null,suppressNavClickUntil=0;
function paintNavDrag(d){
  const st=navDragStretch(d.moved?d.velocity:0,d.reduced);
  d.pill.style.transform=
    `translateX(${d.currentX}px) scale(${st.x.toFixed(3)},${st.y.toFixed(3)})`;
}
function attachPillDrag(box,opts){
  if(!box||box._dragBound)return;
  box._dragBound=true;
  box.addEventListener("pointerdown",ev=>{
    if(navDrag||ev.isPrimary===false)return;
    if(ev.pointerType==="mouse"&&ev.button!==0)return;
    const pill=box.querySelector(opts.pill);
    const buttons=[...box.querySelectorAll("button")];
    if(!pill||!buttons.length)return;
    const geo=buttons.map(b=>({view:opts.value(b),x:b.offsetLeft,w:b.offsetWidth,
      center:b.offsetLeft+b.offsetWidth/2}));
    const activeIndex=Math.max(0,buttons.findIndex(b=>b.classList.contains("on")));
    const width=pill.offsetWidth||geo[activeIndex].w;
    const rect=box.getBoundingClientRect();
    const fingerX=ev.clientX-rect.left;
    const targetX=navFingerX(geo,width,fingerX);
    navDrag={id:ev.pointerId,box,nav:box,opts,pill,buttons,geo,activeIndex,rectLeft:rect.left,
      startClientX:ev.clientX,targetX,
      currentX:pill._geo?pill._geo.x:geo[activeIndex].x,
      width,moved:false,lastX:ev.clientX,lastT:performance.now(),velocity:0,raf:0,
      reduced:typeof reducedMotion==="function"&&reducedMotion()};
    const d=navDrag;
    pill.style.width=width+"px";
    box.classList.add("dragging");
    const near=navNearestIndex(geo.map(g=>g.center),targetX+width/2);
    buttons.forEach((b,i)=>b.classList.toggle("drag-near",i===near));
    /* Capture on the pressed button (not the box) so the tap click still
       targets that button; gap/padding presses capture on the box. */
    const btn=ev.target.closest?ev.target.closest("button"):null;
    try{(btn||box).setPointerCapture(ev.pointerId);}catch(e){}
    /* Glide under the finger immediately (direct, no rebound); once he
       actually drags, painting switches to synchronous 1:1 tracking. */
    const glide=()=>{
      d.raf=0;
      if(navDrag!==d||d.moved)return;
      d.currentX=navDragStep(d.currentX,d.targetX,d.reduced);
      if(Math.abs(d.targetX-d.currentX)<.5)d.currentX=d.targetX;
      paintNavDrag(d);
      if(d.currentX!==d.targetX)d.raf=requestAnimationFrame(glide);
    };
    glide();
  });
  box.addEventListener("pointermove",ev=>{
    const d=navDrag;
    if(!d||ev.pointerId!==d.id)return;
    const dx=ev.clientX-d.startClientX;
    if(!d.moved&&Math.abs(dx)<3)return;
    d.moved=true;
    ev.preventDefault();
    const now=performance.now(),dt=Math.max(1,now-d.lastT);
    d.velocity=d.velocity*.55+((ev.clientX-d.lastX)/dt)*.45;
    d.lastX=ev.clientX;d.lastT=now;
    d.targetX=navFingerX(d.geo,d.width,ev.clientX-d.rectLeft);
    d.currentX=d.targetX; /* glued to the finger, painted synchronously */
    paintNavDrag(d);
    const near=navNearestIndex(d.geo.map(g=>g.center),d.targetX+d.width/2);
    d.buttons.forEach((b,i)=>b.classList.toggle("drag-near",i===near));
  });
  const finish=(ev,cancelled)=>{
    const d=navDrag;
    if(!d||ev.pointerId!==d.id)return;
    navDrag=null;
    if(d.raf)cancelAnimationFrame(d.raf);
    d.nav.classList.remove("dragging");
    d.buttons.forEach(b=>b.classList.remove("drag-near"));
    if(cancelled){
      if(d.moved)suppressNavClickUntil=Date.now()+400;
      movePill(d.pill,d.buttons[d.activeIndex]);return;
    }
    if(!d.moved){
      /* Plain tap: click handler navigates. If he tapped the current tab
         off-center, settle the pill back onto it; another tab's click
         re-renders and positionPills lands it there. */
      const btn=ev.target.closest?ev.target.closest("button"):null;
      if(!btn||d.opts.value(btn)===d.geo[d.activeIndex].view)
        movePill(d.pill,d.buttons[d.activeIndex]);
      else if(d.opts.onTap)d.opts.onTap(d);
      return;
    }
    suppressNavClickUntil=Date.now()+400;
    const rel=navDragRelease(d.geo.map(g=>g.center),
      d.targetX+d.width/2,d.activeIndex);
    if(rel.changed){
      buzz(8);d.opts.onSelect(d,rel.index);
    }else{
      movePill(d.pill,d.buttons[d.activeIndex]);
    }
  };
  box.addEventListener("pointerup",ev=>finish(ev,false));
  box.addEventListener("pointercancel",ev=>finish(ev,true));
}
function cancelNavDrag(){
  const d=navDrag;if(!d)return;
  navDrag=null;
  if(d.raf)cancelAnimationFrame(d.raf);
  d.nav.classList.remove("dragging");
  d.buttons.forEach(b=>b.classList.remove("drag-near"));
  if(d.moved)suppressNavClickUntil=Date.now()+400;
  movePill(d.pill,d.buttons[d.activeIndex]);
}
function attachNavDrag(nav){
  attachPillDrag(nav,{pill:".nav-pill",value:b=>b.dataset.view,
    onSelect:(d,i)=>{ui.editDay=false;go(d.geo[i].view);}});
}
/* Progress range pill (Semaine/Mois/Année/Tout): same finger drag as the
   bottom menu. On release/tap the pill's current position is handed to
   positionPills via ui._pillGeo, so the re-rendered pill starts exactly
   where the finger left it and settles smoothly — no snap, no flicker. */
function attachSegDrag(box){
  attachPillDrag(box,{pill:".seg-pill",value:b=>b.dataset.value,
    onTap:d=>{ui._pillGeo[box.dataset.pill]={x:d.currentX,w:d.width};},
    onSelect:(d,i)=>{ui._pillGeo[box.dataset.pill]={x:d.targetX,w:d.width};
      ui.progressRange=d.geo[i].view;render();}});
}
function positionPills(){
  const nav=document.getElementById("bottomnav");
  if(nav&&!nav.hidden&&!(navDrag&&navDrag.box===nav))
    movePill(nav.querySelector(".nav-pill"),nav.querySelector("button.on"));
  document.querySelectorAll("[data-pill]").forEach(box=>{
    if(navDrag&&navDrag.box===box)return;
    const pill=box.querySelector(".seg-pill"),btn=box.querySelector("button.on");
    if(!pill||!btn)return;
    const key=box.dataset.pill,prev=ui._pillGeo[key];
    if(prev&&!pill._geo){pill.style.width=prev.w+"px";
      pill.style.transform=`translateX(${prev.x}px)`;pill._geo=prev;}
    requestAnimationFrame(()=>{movePill(pill,btn);ui._pillGeo[key]=pill._geo;});
  });
}
let resizeTick=null;
window.addEventListener("resize",()=>{cancelNavDrag();clearTimeout(resizeTick);
  resizeTick=setTimeout(()=>{positionPills();drawStars();},120);});
window.addEventListener("blur",cancelNavDrag);

/* ---------- actions ---------- */
document.addEventListener("click",async(ev)=>{
  const el=ev.target.closest("[data-action]");
  /* The click that ends a menu drag must not also fire as a tab tap. */
  if(el&&(el.dataset.action==="nav"||el.dataset.action==="range")&&Date.now()<suppressNavClickUntil)return;
  if(state.prefs.haptics&&ev.target.closest("button")&&navigator.vibrate)navigator.vibrate(8);
  if(!el)return;
  const a=el.dataset.action,d=el.dataset;
  const dateIso=ui.date||todayIso();
  switch(a){
    case "brand":{
      el.classList.remove("droplet-press");void el.offsetWidth;
      el.classList.add("droplet-press");
      setTimeout(()=>el.classList.remove("droplet-press"),600);
      buzz(10);break;}
    case "nav": ui.editDay=false;go(d.view);break;
    case "open-day": ui.editDay=false;go("day",{date:d.date});break;
    case "select-date": ui.date=d.date;go("day",{date:d.date});break;
    case "week": ui.weekOffset+=Number(d.dir);render();break;
    case "open-exercise": go("exercise",{exerciseId:d.id,from:d.from||ui.view,
      date:d.date||ui.date});break;
    case "back-exercise":
      if(ui.from==="day"||ui.from==="live")go(ui.from,{date:ui.date});
      else go(ui.from||"home");break;
    case "fav":{const e=exerciseById(d.id);if(e){e.favorite=!e.favorite;save();render();}break;}
    case "delete-custom":{
      state.exercises=state.exercises.filter(e=>e.id!==d.id);
      state.programExercises=state.programExercises.filter(p=>p.exerciseId!==d.id);
      save();toast(t("deleted"));go("library");break;}
    case "toggle-edit": ui.editDay=!ui.editDay;render();break;
    case "day-type":{const pd=programDay(dowMon(parseIso(dateIso)));
      if(pd){pd.type=d.value;save();render();}break;}
    case "pe-move":{
      const dow=dowMon(parseIso(dateIso)),items=programItems(dow);
      const i=items.findIndex(p=>p.id===d.id),j=i+Number(d.dir);
      if(i>=0&&j>=0&&j<items.length){
        const tmp=items[i].sortOrder;items[i].sortOrder=items[j].sortOrder;items[j].sortOrder=tmp;
        save();render();}break;}
    case "pe-remove":
      state.programExercises=state.programExercises.filter(p=>p.id!==d.id);
      save();render();break;
    case "pe-add": pickerSheet("add");break;
    case "pe-replace": pickerSheet("replace",d.id);break;
    case "pick":{
      const dow=dowMon(parseIso(dateIso));
      if(ui.pickerFor?.mode==="replace"){
        const p=state.programExercises.find(x=>x.id===ui.pickerFor.peId);
        if(p)p.exerciseId=d.id;
      }else{
        const max=Math.max(-1,...programItems(dow).map(p=>p.sortOrder));
        state.programExercises.push({id:"pe"+Date.now(),dayOfWeek:dow,exerciseId:d.id,
          sets:3,repsText:"10",restSec:90,sortOrder:max+1});
      }
      save();closeSheet();render();break;}
    case "custom-exercise": customSheet();break;
    case "custom-save":{
      const en=document.getElementById("ce-en").value.trim();
      const ar=document.getElementById("ce-ar").value.trim();
      const fr=document.getElementById("ce-fr").value.trim();
      if(!en&&!ar&&!fr){toast(t("name_required"));break;}
      const e={id:"custom_"+Date.now(),nameEn:en||ar||fr,nameAr:ar||en||fr,nameFr:fr||en||ar,
        muscleGroup:document.getElementById("ce-group").value,
        musclesEn:"",musclesAr:"",musclesFr:"",
        equipmentEn:document.getElementById("ce-equip").value.trim(),
        equipmentAr:document.getElementById("ce-equip").value.trim(),
        equipmentFr:document.getElementById("ce-equip").value.trim(),
        instructionsEn:document.getElementById("ce-how").value.trim(),
        instructionsAr:document.getElementById("ce-how").value.trim(),
        instructionsFr:document.getElementById("ce-how").value.trim(),
        mistakesEn:"",mistakesAr:"",mistakesFr:"",
        safetyEn:t("safety_generic"),safetyAr:t("safety_generic"),safetyFr:t("safety_generic"),
        isTendon:false,isCustom:true,favorite:false};
      state.exercises.push(e);
      const dow=dowMon(parseIso(dateIso));
      const max=Math.max(-1,...programItems(dow).map(p=>p.sortOrder));
      state.programExercises.push({id:"pe"+Date.now(),dayOfWeek:dow,exerciseId:e.id,
        sets:3,repsText:"10",restSec:90,sortOrder:max+1});
      save();closeSheet();render();toast(t("saved"));break;}
    case "reset-plan":
      confirmSheet(t("reset_plan"),t("reset_plan_text"),"reset-plan-do");break;
    case "reset-plan-do":{
      const fresh=seedState();
      state.programDays=fresh.programDays;state.programExercises=fresh.programExercises;
      save();closeSheet();render();toast(t("saved"));break;}
    case "start-live": ensureSession(d.date);ui.readinessSkipped=false;ui.readinessDraft={};go("live",{date:d.date});break;
    case "timer-state":{const s=sessionFor(dateIso);if(!s)break;
      setTimerState(s,d.state);buzz(20);render();break;}
    case "item-searching":{const s=sessionFor(dateIso);if(!s)break;
      setTimerState(s,"searching");render();break;}
    case "item-busy":{const s=sessionFor(dateIso);if(!s)break;
      setTimerState(s,"waiting");render();busySheet(Number(d.item));break;}
    case "busy-next":{const s=sessionFor(dateIso);if(!s)break;
      const idx=Number(d.item),item=s.items[idx];
      item.waitingMachine=true;
      s.items.splice(idx,1);s.items.push(item);
      setTimerState(s,"training");closeSheet();render();toast(t("moved_to_end"));break;}
    case "alternatives-open": alternativesSheet(Number(d.item));break;
    case "swap-exercise":{const s=sessionFor(dateIso);if(!s)break;
      const item=s.items[Number(d.item)],last=lastSet(d.id);
      item.exerciseId=d.id;item.waitingMachine=false;item.skipped=false;
      item.sets=item.sets.filter(x=>!x.warmup).map(x=>({weightKg:last?last.weightKg:0,
        reps:last?last.reps:x.reps,durationSec:last?last.durationSec||0:x.durationSec||0,
        done:false,effort:null,warmup:false}));
      setTimerState(s,"training");closeSheet();render();
      toast(t("swapped_to")+" "+exName(exerciseById(d.id)));break;}
    case "apply-suggestion":{const s=sessionFor(dateIso);if(!s)break;
      s.items[Number(d.item)].sets.forEach(x=>{if(!x.done&&!x.warmup)x.weightKg=Number(d.weight);});
      save();render();break;}
    case "set-effort":{const s=sessionFor(dateIso);if(!s)break;
      const x=s.items[Number(d.item)].sets[Number(d.set)];
      x.effort=x.effort===d.value?null:d.value;save();render();break;}
    case "warmup-open": warmupSheet(Number(d.item));break;
    case "warmup-apply":{const s=sessionFor(dateIso);if(!s)break;
      const item=s.items[Number(d.item)];
      const working=Math.max(0,...item.sets.filter(x=>!x.warmup).map(x=>x.weightKg));
      const ramp=warmupRamp(working).map(x=>({weightKg:x.weightKg,reps:x.reps,
        done:false,effort:null,warmup:true}));
      item.sets=[...ramp,...item.sets.filter(x=>!x.warmup)];
      save();closeSheet();render();toast(t("warmup_added"));break;}
    case "plate-open": plateSheet(Number(d.item));break;
    case "readiness":{const s=sessionFor(dateIso);if(!s)break;
      ui.readinessDraft[d.field]=Number(d.value);
      el.parentElement.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===el));
      if(ui.readinessDraft.sleep&&ui.readinessDraft.soreness&&ui.readinessDraft.energy){
        s.readiness={...ui.readinessDraft};ui.readinessDraft={};save();render();}
      break;}
    case "readiness-skip": ui.readinessSkipped=true;render();break;
    case "set-done":{const s=sessionFor(dateIso);if(!s)break;
      const x=s.items[Number(d.item)]?.sets[Number(d.set)];if(!x)break;
      x.done=!x.done;save();render();
      if(x.done)buzz(30);break;}
    case "set-add":{const s=sessionFor(dateIso),item=s?.items[Number(d.item)];if(!item)break;
      const last=item.sets[item.sets.length-1];
      item.sets.push({weightKg:last?last.weightKg:0,reps:last?last.reps:10,
        durationSec:last?last.durationSec||0:0,done:false,effort:null,warmup:false});
      save();render();break;}
    case "set-remove":{const s=sessionFor(dateIso),item=s?.items[Number(d.item)];if(!item)break;
      if(item.sets.length>1)item.sets.splice(Number(d.set),1);
      save();render();break;}
    case "item-skip":{const s=sessionFor(dateIso),item=s?.items[Number(d.item)];if(!item)break;
      item.skipped=!item.skipped;save();render();break;}
    case "rest-open": openRest(Number(d.sec));break;
    case "rest-preset": openRest(Number(d.sec));break;
    case "rest-custom-set":{
      const v=Number(document.getElementById("rest-custom").value);
      if(v>=5)openRest(v);break;}
    case "rest-toggle":
      if(rest.running){rest.left=Math.max(0,Math.round((rest.endAt-Date.now())/1000));rest.running=false;}
      else{rest.endAt=Date.now()+rest.left*1000;rest.running=true;}
      drawRest();break;
    case "rest-reset": openRest(rest.total);break;
    case "finish-open":
      confirmSheet(t("finish_workout"),t("finish_text"),"finish-do",false);break;
    case "finish-do": closeSheet();finishWorkout();break;
    case "range": ui.progressRange=d.value;render();break;
    case "pr-select": ui.prExercise=d.id;render();break;
    case "ob-set":{
      const nameEl=document.getElementById("ob-name");
      if(nameEl)ui.ob.name=nameEl.value;
      ui.ob[d.field]=d.value;
      if(d.field==="language"){state.prefs.language=d.value;save();}
      render();break;}
    case "ob-finish":{
      const name=document.getElementById("ob-name").value.trim();
      Object.assign(state.prefs,ui.ob,{name,onboarded:true});
      save();ui.ob=null;go("home");toast(t("welcome_text"));break;}
    case "pref-set":{
      let v=d.value;
      if(d.field==="weeklyGoal"||d.field==="restDefaultSec")v=Number(v);
      state.prefs[d.field]=v;save();render();break;}
    case "reminder-day":{
      const day=Number(d.day),arr=state.prefs.reminderDays;
      state.prefs.reminderDays=arr.includes(day)?arr.filter(x=>x!==day):[...arr,day].sort();
      save();render();break;}
    case "notif-enable":{
      if(!("Notification"in window)){toast(t("notif_unsupported"));break;}
      const perm=await Notification.requestPermission();
      if(perm==="granted"){state.prefs.notifications=true;save();
        notify(t("reminder_title"),t("test_notification_body"));}
      render();break;}
    case "notif-test":{
      if(!("Notification"in window)){toast(t("notif_unsupported"));break;}
      if(Notification.permission!=="granted"){
        const perm=await Notification.requestPermission();
        if(perm!=="granted"){toast(t("notif_denied"));render();break;}
        state.prefs.notifications=true;save();}
      const ok=await notify(t("reminder_title"),t("test_notification_body"));
      toast(ok?t("test_sent"):t("notif_denied"));render();break;}
    case "install":{
      if(deferredInstall){deferredInstall.prompt();
        const choice=await deferredInstall.userChoice;
        if(choice.outcome==="accepted")deferredInstall=null;
        render();}
      break;}
    case "export":{
      const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
      const aEl=document.createElement("a");
      aEl.href=URL.createObjectURL(blob);
      aEl.download="ng7-fitness-backup-"+todayIso()+".json";
      aEl.click();setTimeout(()=>URL.revokeObjectURL(aEl.href),4000);
      toast(t("exported"));break;}
    case "delete-open":
      confirmSheet(t("delete_data"),t("delete_data_text"),"delete-do");break;
    case "delete-do":
      localStorage.removeItem(LS_KEY);localStorage.removeItem("ng7_last_reminder");
      state=seedState();save();ui.search="";ui.weekOffset=0;ui.date=null;
      closeSheet();ui.ob=null;go("home");render();toast(t("deleted"));break;
    case "sheet-close": closeSheet();break;
    case "sheet-back": if(ev.target===el)closeSheet();break;
  }
});
document.addEventListener("change",async(ev)=>{
  const el=ev.target.closest("[data-bind]");if(!el)return;
  const b=el.dataset.bind,d=el.dataset,dateIso=ui.date||todayIso();
  switch(b){
    case "day-title-en":{const pd=programDay(dowMon(parseIso(dateIso)));
      if(pd){pd.titleEn=el.value;save();}break;}
    case "day-title-ar":{const pd=programDay(dowMon(parseIso(dateIso)));
      if(pd){pd.titleAr=el.value;save();}break;}
    case "day-title-fr":{const pd=programDay(dowMon(parseIso(dateIso)));
      if(pd){pd.titleFr=el.value;save();}break;}
    case "pe-sets":{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.sets=Math.min(10,Math.max(1,Number(el.value)||1));delete p.setsLabel;save();}break;}
    case "pe-reps":{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.repsText=el.value.trim()||"10";save();}break;}
    case "pe-rest":{const p=state.programExercises.find(x=>x.id===d.id);
      if(p){p.restSec=Math.max(0,Number(el.value)||0);save();}break;}
    case "set-weight":{const s=sessionFor(dateIso);
      if(!s?.items[Number(d.item)]?.sets[Number(d.set)])break;
      s.items[Number(d.item)].sets[Number(d.set)].weightKg=
        fromDisplay(Math.max(0,Number(el.value)||0));save();break;}
    case "set-reps":{const s=sessionFor(dateIso);
      if(!s?.items[Number(d.item)]?.sets[Number(d.set)])break;
      s.items[Number(d.item)].sets[Number(d.set)].reps=
        Math.max(0,Number(el.value)||0);save();break;}
    case "set-duration":{const s=sessionFor(dateIso);
      if(!s?.items[Number(d.item)]?.sets[Number(d.set)])break;
      s.items[Number(d.item)].sets[Number(d.set)].durationSec=
        Math.max(0,Number(el.value)||0);save();break;}
    case "session-notes":{const s=sessionFor(dateIso);
      if(s){s.notes=el.value;save();}break;}
    case "pref-name": state.prefs.name=el.value.trim();save();render();break;
    case "pref-bool":{
      state.prefs[d.key]=el.checked;save();
      if(d.key==="notifications"&&el.checked&&"Notification"in window&&
         Notification.permission==="default"){
        const perm=await Notification.requestPermission();
        if(perm!=="granted"){state.prefs.notifications=false;save();toast(t("notif_denied"));}
      }
      render();break;}
    case "reminder-time":{
      const[h,m]=el.value.split(":").map(Number);
      if(!isNaN(h)){state.prefs.reminderHour=h;state.prefs.reminderMinute=m||0;save();}
      break;}
    case "import-file":{
      const file=el.files&&el.files[0];if(!file)break;
      try{
        const parsed=JSON.parse(await file.text());
        if(!parsed||typeof parsed!=="object"||!parsed.prefs||typeof parsed.prefs!=="object"||
           !Array.isArray(parsed.exercises)||!parsed.exercises.length||
           !parsed.sessions||typeof parsed.sessions!=="object"||Array.isArray(parsed.sessions))
          throw new Error("bad backup");
        state=migrateState(parsed);save();toast(t("import_done"));go("home");
      }catch(e){toast(t("import_error"));}
      break;}
  }
});

/* ---------- NG7 ambience (transferred from the NG7 main site) ----------
   Stars are drawn once and stay still; they only answer scroll with a small
   depth shift, then sleep. A soft silver star appears where he taps. The
   cinematic entry is short, tap-to-skip, and off under reduced motion. */
const reducedMotion=()=>window.matchMedia&&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function drawStars(){
  const c=document.getElementById("stars");if(!c||!c.getContext)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  const w=window.innerWidth||390,h=(window.innerHeight||844)*1.12;
  c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
  const ctx=c.getContext("2d");if(!ctx)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const phone=w<700,count=phone?110:170;
  for(let i=0;i<count;i++){
    const depth=rnd(),x=rnd()*w,y=rnd()*h;
    const r=depth<.55?.6:depth<.88?1:1.5;
    const a=.25+depth*.65;
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle=depth>.9?`rgba(255,255,255,${a})`:`rgba(205,226,255,${a})`;
    ctx.fill();
    if(depth>.93){ctx.beginPath();
      ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);
      ctx.strokeStyle=`rgba(230,240,255,${a*.55})`;ctx.lineWidth=.7;ctx.stroke();}
  }
}
let starTick=null,scrollTick=null;
window.addEventListener("scroll",()=>{
  document.body.classList.add("is-scrolling");
  clearTimeout(scrollTick);
  scrollTick=setTimeout(()=>document.body.classList.remove("is-scrolling"),140);
  if(reducedMotion()||starTick)return;
  starTick=requestAnimationFrame(()=>{
    starTick=null;
    const y=Math.max(-26,Math.min(26,-(window.scrollY||0)*.02));
    document.documentElement.style.setProperty("--star-y",y.toFixed(1)+"px");
  });
},{passive:true});
document.addEventListener("pointerdown",(ev)=>{
  const entry=document.getElementById("entry");
  if(entry&&!entry.classList.contains("done"))entry.classList.add("done");
  if(reducedMotion())return;
  const st=document.createElement("span");
  st.className="tap-star";st.setAttribute("aria-hidden","true");
  st.style.left=ev.clientX+"px";st.style.top=ev.clientY+"px";
  document.body.appendChild(st);
  setTimeout(()=>st.remove(),950);
},{passive:true});
document.addEventListener("keydown",(ev)=>{
  if(ev.key==="Escape")closeSheet();
});

/* ---------- init ---------- */
if("serviceWorker"in navigator&&location.protocol.startsWith("http")){
  window.addEventListener("load",()=>{
    const hadController=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js")
      .then(reg=>{if(reg&&reg.update)reg.update().catch(()=>{});}).catch(()=>{});
    navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(hadController&&!sessionStorage.getItem("ng7_sw_reloaded")){
        sessionStorage.setItem("ng7_sw_reloaded","1");location.reload();}
    });
  });
}
render();
drawStars();
reminderCheck();
