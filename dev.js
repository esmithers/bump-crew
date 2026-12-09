'use strict';
// Week-by-week development details for the Stats tab. Typical timing only: every pregnancy varies.
window.BUMP_DEV = {
  // week: [focus tags, what's developing]
  weeks: {
    4:  [['Placenta','Body plan'], ['The embryo settles into the lining of the uterus.', 'Three cell layers form; together they will become every organ, muscle and bone.', 'The placenta and amniotic sac begin to form.']],
    5:  [['Heart','Brain & spine'], ['A simple heart tube forms and starts to beat.', 'The neural tube, the start of the brain and spinal cord, is forming.', 'Early blood vessels begin to circulate blood.']],
    6:  [['Brain & spine','Face','Arms & legs'], ['The neural tube closes along the back.', 'Small buds appear that will become arms and legs.', 'Folds on the face begin to shape the jaw, cheeks and chin.', 'Cardiac activity may be seen on an early ultrasound.']],
    7:  [['Brain','Eyes','Kidneys'], ['The brain is growing quickly and dividing into its main regions.', 'Hands and feet look like little paddles.', 'The lenses of the eyes start to form.', 'The kidneys begin developing.']],
    8:  [['Hands & feet','Nerves','Movement'], ['Fingers and toes begin to separate, though still webbed.', 'Nerve cells are branching out to connect with each other.', 'Baby starts making small movements that are too tiny to feel.', 'Every major organ has started forming.']],
    9:  [['Heart','Muscles','Ears'], ['The heart has divided into four chambers.', 'The embryonic tail is gone.', 'Tiny muscles form, allowing more movement.', 'The outer ears and eyelids are taking shape.']],
    10: [['Organs','Teeth','Eyes'], ['Baby is now called a fetus; the major organs are formed and starting to work.', 'Tooth buds form under the gums.', 'Eyelids close and will stay shut until around week 26.', 'Nail beds begin on the fingers and toes.']],
    11: [['Bones','Hands','Reproductive organs'], ['Bones begin to harden.', 'Hands can open and close into fists.', 'The reproductive organs begin to develop.']],
    12: [['Reflexes','Kidneys','Digestion'], ['Reflexes switch on: fingers curl and toes flex.', 'The intestines move from the umbilical cord into the abdomen.', 'The kidneys start making urine.', 'Hormone-making glands like the pituitary start working.']],
    13: [['Hands','Voice box','Growth'], ['Fingerprints are forming on the fingertips.', 'The vocal cords are developing.', "The body is starting to catch up to the head's size."]],
    14: [['Face','Skin & hair','Growth'], ['Facial muscles let baby squint, frown and grimace.', 'Fine, soft hair called lanugo may begin to grow.', 'The arms reach their proportional length.']],
    15: [['Bones','Eyes','Legs'], ['The skeleton keeps hardening and shows up more on ultrasound.', 'Baby can sense light through closed eyelids.', 'The legs are growing longer than the arms.']],
    16: [['Eyes','Face','Skin'], ['The eyes make small, slow movements.', 'Coordinated facial muscles make little expressions possible.', 'The skin is thin and nearly see-through.']],
    17: [['Fat','Bones','Umbilical cord'], ['Fat stores start to build under the skin.', 'Cartilage keeps turning into bone.', 'The umbilical cord grows thicker and stronger.']],
    18: [['Hearing','Nerves','Movement'], ['The ears are in their final position and baby may start to hear sounds.', 'A protective coating called myelin begins forming around the nerves.', 'Flips and kicks are getting stronger.']],
    19: [['Skin','Senses'], ['A waxy, protective coating called vernix forms on the skin.', 'Lanugo covers much of the body.', 'Areas of the brain for smell, taste, hearing, vision and touch are developing.']],
    20: [['Digestion','Movement','Halfway'], ['Baby swallows more amniotic fluid, which is practice for digesting.', 'Meconium, baby’s first poop, starts forming in the intestines.', 'Many moms feel clear kicks by now.']],
    21: [['Blood','Movement','Taste'], ['Bone marrow begins helping to make blood cells.', 'Movements are stronger and more coordinated.', 'Flavors from what mom eats can reach the amniotic fluid.']],
    22: [['Face','Grip','Eyes'], ['Eyebrows and lips are more distinct.', 'The grip is getting stronger.', 'The eyes are formed, though the irises do not have their color yet.']],
    23: [['Hearing','Skin','Growth'], ['Hearing is improving: voices, music and mom’s heartbeat.', 'The skin is wrinkled and pinkish as blood vessels develop underneath.', 'Steady weight gain begins.']],
    24: [['Lungs','Hands & feet','Sleep'], ['The lungs grow branches and start making surfactant, which helps them inflate after birth.', 'Footprints and fingerprints are fully formed.', 'Sleep and wake cycles are developing.']],
    25: [['Fat','Hearing','Hair'], ['Baby is filling out with more fat.', 'Familiar voices may get a response.', 'Hair on the head is growing and may have color.']],
    26: [['Eyes','Lungs','Senses'], ['The eyes begin to open.', 'The lungs keep developing air sacs.', 'Baby responds more to sound and touch.']],
    27: [['Brain','Sleep','Hiccups'], ['Brain tissue and activity are ramping up.', 'Sleep and wake cycles are more regular.', 'Baby may get hiccups, felt as little rhythmic jumps.']],
    28: [['Eyes','Sleep','Third trimester'], ['Eyelashes are in, and baby can blink.', 'Rapid eye movement shows up during sleep.', 'The third trimester begins: from here it is mostly growing and maturing.']],
    29: [['Muscles','Lungs','Head'], ['Muscles and lungs keep maturing.', 'The head grows to make room for the developing brain.', 'Kicks and stretches are stronger.']],
    30: [['Fat','Skin & hair','Blood'], ['Weight gain speeds up.', 'Lanugo starts to fall away.', 'Bone marrow takes over making red blood cells.']],
    31: [['Senses','Eyes','Movement'], ['Baby can turn their head from side to side.', 'The pupils can react to light.', 'Information from all five senses is being processed.']],
    32: [['Nails','Breathing','Skin'], ['Fingernails and toenails are in.', 'Baby practices breathing movements.', 'The skin is less see-through as fat builds.']],
    33: [['Bones','Immunity'], ['Bones keep hardening, but the skull stays soft and flexible for birth.', 'Antibodies pass from mom to baby, building early immunity.']],
    34: [['Lungs','Nerves','Skin'], ['The nervous system and lungs keep maturing.', 'The vernix coating thickens.', 'Fingernails reach the fingertips.']],
    35: [['Kidneys','Liver','Growth'], ['The kidneys are fully developed.', 'The liver can process some waste.', 'Most growth now is weight, and space is getting tight.']],
    36: [['Position','Feeding','Skin & hair'], ['Baby may drop lower into the pelvis to get ready.', 'Most lanugo is gone.', 'The muscles for sucking are ready.']],
    37: [['Breathing','Feeding','Fat'], ['Early term: baby is practicing breathing, sucking and gripping.', 'Fat layers keep building.', 'Baby may settle head-down.']],
    38: [['Organs','Brain','Nails'], ['The organs are ready for life outside.', 'Toenails reach the tips of the toes.', 'The brain keeps developing quickly, and will after birth too.']],
    39: [['Lungs','Fat','Full term'], ['Full term.', 'The lungs keep making more surfactant.', 'Fat helps baby stay warm after birth.']],
    40: [['Due date','Skull'], ['The skull bones are not fused yet, so they can shift during birth.', 'Most babies arrive between 37 and 42 weeks.', 'Only a small share are born on their actual due date.']]
  },
  // Body systems and their milestones: [week, milestone]
  systems: [
    ['Heart & blood', [[5,'Heart tube starts beating'],[9,'Four chambers formed'],[21,'Bone marrow begins making blood cells'],[30,'Bone marrow takes over red blood cells']]],
    ['Brain & nerves', [[6,'Neural tube closes'],[18,'Nerves start getting their protective coating'],[27,'Regular sleep and wake cycles'],[38,'Still growing fast, and will after birth']]],
    ['Senses', [[7,'Eyes and ears begin forming'],[18,'May start hearing sounds'],[26,'Eyes begin to open'],[31,'Pupils react to light']]],
    ['Lungs', [[5,'Lung buds form'],[24,'Starts making surfactant'],[32,'Practicing breathing movements'],[39,'Making more surfactant for birth']]],
    ['Bones & muscles', [[8,'Skeleton forms as cartilage'],[11,'Bones begin to harden'],[20,'Kicks usually felt by now'],[33,'Bones harden; skull stays flexible']]],
    ['Hands & feet', [[8,'Fingers and toes separate'],[13,'Fingerprints forming'],[24,'Footprints fully formed'],[32,'Nails are in']]],
    ['Skin & hair', [[14,'Lanugo begins'],[19,'Vernix coating forms'],[30,'Lanugo starts falling away'],[36,'Most lanugo gone']]],
    ['Digestion & kidneys', [[12,'Kidneys make urine; intestines settle in'],[20,'Meconium forming'],[35,'Kidneys fully developed']]]
  ]
};
