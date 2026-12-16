/* ============================================================
   فهمان — بيانات المواد + إجابات تجريبية واقعية
   ============================================================ */

const SUBJECTS = {
  ar: [
    { id:'arabic', name:'لغة عربية', sub:'نحو وقراءة', icon:'i-book' },
    { id:'math',   name:'رياضيات',  sub:'Math',       icon:'i-calculator' },
    { id:'science',name:'علوم',     sub:'Science',    icon:'i-flask' },
    { id:'social', name:'دراسات اجتماعية', sub:'تاريخ وجغرافيا', icon:'i-map' },
    { id:'ict',    name:'تكنولوجيا المعلومات', sub:'ICT', icon:'i-laptop' },
    { id:'english',name:'لغة إنجليزية', sub:'English', icon:'i-abc' }
  ],
  lang: [
    { id:'math',   name:'Math', sub:'رياضيات', icon:'i-calculator' },
    { id:'science',name:'Science', sub:'علوم', icon:'i-flask' },
    { id:'english',name:'English', sub:'لغة إنجليزية', icon:'i-abc' },
    { id:'arabic', name:'لغة عربية', sub:'نحو وقراءة', icon:'i-book' },
    { id:'social', name:'دراسات اجتماعية', sub:'تاريخ وجغرافيا', icon:'i-map' },
    { id:'ict',    name:'ICT', sub:'تكنولوجيا المعلومات', icon:'i-laptop' }
  ]
};

const GRADE_NAME = { '5':'الصف الخامس الابتدائي', '6':'الصف السادس الابتدائي' };
const SYSTEM_NAME = { ar:'عربي', lang:'تجريبي لغات' };

/* ---------- الإجابات التجريبية ---------- */
const MOCKS = {
  ar: {
    math: {
      5: {
        q:'٢/٣ + ١/٤ = كام؟',
        idea:'لما نجمع كسرين مقامهم مختلف، مش بنقدر نجمع البسط على طول. الأول بنوحّد المقام، يعني نخلي الجزء اللي تحت في الكسرين نفس الحاجة، وبعدها نجمع البسط بس.',
        required:'المطلوب جمع كسرين مقامهم مختلف، والناتج في أبسط صورة.',
        given:['الكسر الأول: ٢/٣','الكسر الثاني: ١/٤','الإشارة: جمع (+)'],
        keywords:['مقام مشترك','المضاعف المشترك الأصغر','أبسط صورة'],
        steps:[
          { t:'نشوف المقامين', d:'المقامات هي ٣ و ٤. أصغر عدد يقبل القسمة على الاتنين هو <b>١٢</b>، وده المقام المشترك.' },
          { t:'نوحّد الكسر الأول', d:'٢/٣ = (٢×٤)/(٣×٤) = <b>٨/١٢</b>.' },
          { t:'نوحّد الكسر الثاني', d:'١/٤ = (١×٣)/(٤×٣) = <b>٣/١٢</b>.' },
          { t:'نجمع البسط', d:'٨/١٢ + ٣/١٢ = <b>١١/١٢</b>، والمقام يفضل ١٢ زي ما هو.' },
          { t:'نشوف أبسط صورة', d:'١١ عدد أولي ومش بيقسم ١٢، يبقى الكسر خلاص في أبسط صورة.' }
        ],
        final:'١١/١٢',
        simpler:'تخيّل الكسر زي شوكولاتة مقسومة. ٢/٣ يعني شوكولاتة متقسمة ٣ قطع وخدت ٢. و١/٤ شوكولاتة تانية متقسمة ٤ وخدت ١. عشان نجمعهم لازم نقطّع الاتنين بنفس الحجم: نقطّع كل واحدة ١٢ قطعة صغيرة. ساعتها ٢/٣ بقت ٨ قطع، و١/٤ بقت ٣ قطع. ٨ + ٣ = ١١ قطعة من ١٢، يعني ١١/١٢. جرب بنفسك: ١/٢ + ١/٤ = ٢/٤ + ١/٤ = ٣/٤.',
        practice:{ q:'٣/٥ + ١/٢ = كام؟', hint:'أصغر عدد يقبل القسمة على ٥ و٢ هو ١٠، فنوحّد المقامين على ١٠.', answer:'٦/١٠ + ٥/١٠ = ١١/١٠ = ١ و١/١٠' }
      },
      6: {
        q:'٢٠٪ من ١٥٠ جنيه = كام؟',
        idea:'النسبة المئوية معناها "من كل ١٠٠". يعني ٢٠٪ = ٢٠ من كل ١٠٠. عشان نلاقي نسبة من عدد، بنحوّل النسبة لكسر مقامه ١٠٠ ونضربه في العدد.',
        required:'المطلوب إيجاد قيمة نسبة مئوية من عدد.',
        given:['النسبة: ٢٠٪','العدد: ١٥٠'],
        keywords:['٪','من','كسر عشري'],
        steps:[
          { t:'نحوّل النسبة لكسر', d:'٢٠٪ = ٢٠/١٠٠ = <b>٠٫٢</b>.' },
          { t:'نضرب في العدد', d:'٠٫٢ × ١٥٠ = <b>٣٠</b>.' },
          { t:'نتأكد بالحساب الذهني', d:'١٠٪ من ١٥٠ = ١٥، يبقى ٢٠٪ = ١٥ × ٢ = <b>٣٠</b>. النتيجتين متطابقتين.' }
        ],
        final:'٣٠ جنيه',
        simpler:'١٠٪ سهلة جدًا: بنشيل صفر من الرقم. ١٠٪ من ١٥٠ = ١٥. وبما إن ٢٠٪ هي ضعف الـ١٠٪، يبقى ١٥ × ٢ = ٣٠. جرب: ١٠٪ من ٨٠ = ٨، يبقى ٢٠٪ = ١٦.',
        practice:{ q:'٢٥٪ من ٨٠ درجة = كام؟', hint:'٢٥٪ = ربع، يعني اقسم على ٤.', answer:'٨٠ ÷ ٤ = ٢٠ درجة' }
      }
    },
    science: {
      5: {
        q:'ليه النبات محتاج ضوء الشمس؟',
        idea:'النبات بيصنع غذاءه بنفسه في عملية اسمها <b>البناء الضوئي</b>. في العملية دي بياخد ماء من الجذور وثاني أكسيد الكربون من الهوا، ويستخدم ضوء الشمس كطاقة عشان يحوّلهم لسكر (جلوكوز) وأكسجين.',
        required:'المطلوب تفسير دور ضوء الشمس في حياة النبات.',
        given:['النبات بيصنع غذاءه بنفسه','العملية اسمها البناء الضوئي','المكان: الورقة (البلاستيدات الخضراء)'],
        keywords:['البناء الضوئي','الكلوروفيل','ثاني أكسيد الكربون','الأكسجين'],
        steps:[
          { t:'نحدد العملية', d:'النبات بيعمل <b>البناء الضوئي</b>، وده اللي بيخليه يفضل عايش من غير ما ياكل حد.' },
          { t:'نحدد المكونات', d:'ماء + ثاني أكسيد كربون + <b>ضوء الشمس</b> ← جلوكوز + أكسجين.' },
          { t:'نحدد دور الضوء', d:'الضوء هو <b>الطاقة</b> اللي بتشغّل العملية. من غيره مفيش تفاعل، فالنبات مبيصنعش غذاء.' },
          { t:'نربط بالنتيجة', d:'من غير ضوء: النبات يضعف ويصفرّ ويوقف النمو، ومفيش أكسجين يتطلع للهوا.' }
        ],
        final:'ضوء الشمس هو مصدر الطاقة اللازمة لعملية البناء الضوئي، ومن غيرها النبات مبيصنعش غذاءه ومبيعيش.',
        simpler:'فكّر في النبات زي مطبخ صغير. المكونات: ماء وثاني أكسيد كربون. بس المطبخ محتاج نار تشغّله، والنار هنا هي ضوء الشمس. من غير شمس، المكونات موجودة بس الأكل مش بيتطبخ.',
        practice:{ q:'إيه اللي بيطلع من النبات في عملية البناء الضوئي؟', hint:'الحاجة اللي إحنا بنتنفسها.', answer:'الأكسجين (ومعاه سكر الجلوكوز اللي بيستخدمه النبات كغذاء)' }
      },
      6: {
        q:'إيه الفرق بين الخلية النباتية والخلية الحيوانية؟',
        idea:'الاتنين وحدة بناء الكائن الحي، بس الخلية النباتية عندها ٣ حاجات مش موجودة في الحيوانية: <b>الجدار الخلوي</b> و<b>البلاستيدات الخضراء</b> و<b>الفجوة العصارية الكبيرة</b>.',
        required:'المطلوب مقارنة بين نوعين من الخلايا وتحديد الفروق.',
        given:['الخلية النباتية','الخلية الحيوانية','الاتنين ليهم غشاء ونواة وسيتوبلازم'],
        keywords:['جدار خلوي','بلاستيدات خضراء','فجوة عصارية','غشاء بلازمي'],
        steps:[
          { t:'نبدأ بالحاجات المشتركة', d:'الاتنين فيهم <b>غشاء بلازمي</b> و<b>نواة</b> و<b>سيتوبلازم</b> وميتوكوندريا.' },
          { t:'نضيف اللي خاص بالنبات', d:'<b>جدار خلوي</b> من السليلوز بيديها شكل ثابت، و<b>بلاستيدات خضراء</b> فيها كلوروفيل للبناء الضوئي.' },
          { t:'نضيف الفرق الثالث', d:'<b>فجوة عصارية كبيرة</b> بتحفظ الماء وتعطي النبات انتفاخه.' },
          { t:'نستنتج', d:'عشان كده الخلية النباتية مربعة الشكل وثابتة، والحيوانية مستديرة وأكثر مرونة.' }
        ],
        final:'الخلية النباتية بتتميز بجدار خلوي وبلاستيدات خضراء وفجوة عصارية كبيرة، والحيوانية مفيهاش الحاجات دي.',
        simpler:'تخيل الخلية النباتية زي بيت ليه سور من برّه (الجدار الخلوي) ومطبخ شمسي جواه (البلاستيدات الخضراء) وخزان مياه كبير (الفجوة). الخلية الحيوانية بيت من غير سور ولا مطبخ شمسي ولا خزان كبير، بس فيها نفس الأوض والكهربا.',
        practice:{ q:'إيه العضية المسؤولة عن إنتاج الطاقة في الخلية؟', hint:'موجودة في الاتنين، اسمها من "ميتو" يعني خيط صغير.', answer:'الميتوكوندريا' }
      }
    },
    arabic: {
      5: {
        q:'أعرب كلمة «التلميذ» في جملة: يقرأُ التلميذُ الدرسَ.',
        idea:'الإعراب معناه تحديد وظيفة الكلمة في الجملة وحالتها. الجملة الفعلية بتبدأ بفعل، وبعدها <b>الفاعل</b> ودايمًا <b>مرفوع</b>، وبعده <b>المفعول به</b> ودايمًا <b>منصوب</b>.',
        required:'المطلوب إعراب كلمة واحدة وتحديد موقعها الإعرابي.',
        given:['الجملة: يقرأُ التلميذُ الدرسَ','الفعل: يقرأُ','الكلمة المطلوبة: التلميذ'],
        keywords:['فعل + فاعل + مفعول به','مرفوع','علامة الرفع'],
        steps:[
          { t:'نحدد نوع الجملة', d:'الجملة بدأت بفعل <b>يقرأُ</b>، يبقى جملة فعلية.' },
          { t:'نسأل: مين اللي بيقرأ؟', d:'الإجابة: <b>التلميذ</b>. إذن هو الفاعل.' },
          { t:'نحدد الحالة', d:'الفاعل دايمًا مرفوع، وعلامة رفعه هنا <b>الضمة الظاهرة</b> على آخره.' }
        ],
        final:'التلميذُ: فاعل مرفوع وعلامة رفعه الضمة الظاهرة على آخره.',
        simpler:'أسهل طريقة: اسأل الفعل "مين؟". يقرأ… مين؟ التلميذ. اللي بيجاوب على "مين" هو الفاعل، والفاعل مرفوع دايمًا. وجرّب على جملة تانية: كتبَ محمدٌ الواجبَ ← مين كتب؟ محمد ← فاعل مرفوع.',
        practice:{ q:'أعرب كلمة «الدرسَ» في نفس الجملة.', hint:'اسأل: الفعل وقع على إيه؟', answer:'الدرسَ: مفعول به منصوب وعلامة نصبه الفتحة الظاهرة على آخره.' }
      }
    },
    social: {
      5: {
        q:'إيه أهمية موقع مصر الجغرافي؟',
        idea:'موقع مصر بين قارتين وبين بحرين خلّاها <b>ملتقى طرق العالم</b>. أي تجارة بين الشرق والغرب بتعدّي من عندها، وده اللي بيدّيها أهمية اقتصادية واستراتيجية كبيرة.',
        required:'المطلوب شرح أهمية موقع مصر.',
        given:['مصر في شمال شرق أفريقيا','بتطل على البحر المتوسط شمالًا والبحر الأحمر شرقًا','بتربط أفريقيا بآسيا'],
        keywords:['ملتقى الطرق','قناة السويس','البحر المتوسط','البحر الأحمر'],
        steps:[
          { t:'الموقع بين القارات', d:'مصر في ملتقى <b>أفريقيا وآسيا</b>، وده بيخليها بوابة للدخول للقارة الأفريقية.' },
          { t:'الموقع بين البحار', d:'بين <b>البحر المتوسط</b> و<b>البحر الأحمر</b>، وده اللي خلّى <b>قناة السويس</b> ممكنة.' },
          { t:'أهمية القناة', d:'أقصر طريق ملاحي بين أوروبا وآسيا، وده بيدخل لمصر عملة صعبة كل يوم.' },
          { t:'أهمية المناخ والزراعة', d:'الموقع بيدّي مصر مناخ معتدل ووادي نيل خصيب بيقوم عليه الزراعة.' }
        ],
        final:'موقع مصر وسط العالم القديم بين قارتين وبحرين جعلها ملتقى طرق التجارة العالمية، وربط أفريقيا بآسيا عبر قناة السويس.',
        simpler:'تخيل خريطة العالم كأنها مدينة كبيرة، ومصر واقفة في نص الشارع الرئيسي اللي كل الناس لازم تعدّي منه. عشان كده كل التجارة بتمرّ عندها، وده اللي بيخلي موقعها مهم جدًا.',
        practice:{ q:'إيه أهمية قناة السويس لمصر؟', hint:'فكّر في مرور السفن والتجارة.', answer:'أقصر طريق ملاحي بين أوروبا وآسيا، ومصدر مهم للعملة الصعبة.' }
      }
    },
    ict: {
      5: {
        q:'إيه الفرق بين الهاردوير والسوفتوير؟',
        idea:'الكمبيوتر بيتكوّن من حاجتين: <b>الهاردوير</b> وهو كل حاجة بنقدر نلمسها (شاشة، كيبورد، ماوس)، و<b>السوفتوير</b> وهو البرامج والأوامر اللي بتخلّي الهاردوير يشتغل.',
        required:'المطلوب توضيح الفرق بين مكونات مادية وبرمجية.',
        given:['الكمبيوتر فيه مكونات مادية','وفيه برامج','الاتنين لازم يشتغلوا مع بعض'],
        keywords:['هاردوير','سوفتوير','نظام التشغيل'],
        steps:[
          { t:'نعرّف الهاردوير', d:'كل جزء <b>مادي</b> بنلمسه: الشاشة، الكيبورد، الماوس، المعالج.' },
          { t:'نعرّف السوفتوير', d:'كل <b>برنامج</b> أو نظام بيشتغل جوه الجهاز: ويندوز، الرسم، الألعاب.' },
          { t:'نوضّح العلاقة', d:'من غير هاردوير السوفتوير مش هيلاقي حاجة يشتغل عليها، ومن غير سوفتوير الهاردوير قطعة صمّاء.' }
        ],
        final:'الهاردوير هو المكونات المادية اللي بنلمسها، والسوفتوير هو البرامج اللي بتشغّلها، والاتنين مكمّلين لبعض.',
        simpler:'الهاردوير زي جسمك: إيدك ورجلك وعنيك. والسوفتوير زي أفكارك وأوامرك: بتقول لجسمك يعمل إيه. الجسم لوحده من غير أفكار مش هيعمل حاجة، والأفكار من غير جسم مش هتتحرك.',
        practice:{ q:'الكيبورد والماوس بيتصنّفوا هاردوير ولا سوفتوير؟', hint:'اسأل نفسك: بنلمسهم؟', answer:'هاردوير، لأنهم أجزاء مادية بنلمسها.' }
      }
    },
    english: {
      5: {
        q:'Choose: She ____ to school every day. (go / goes)',
        idea:'في المضارع البسيط، لما الفاعل يكون <b>he / she / it</b> بنزوّد <b>s</b> على آخر الفعل. مع I / you / we / they الفعل بيفضل زي ما هو.',
        required:'اختيار الصيغة الصحيحة للفعل في المضارع البسيط.',
        given:['الفاعل: She (مفرد غائب)','الزمن: every day → مضارع بسيط','الفعل: go'],
        keywords:['Present Simple','third person singular','+s'],
        steps:[
          { t:'نحدد الزمن', d:'every day معناها عادة متكررة → <b>Present Simple</b>.' },
          { t:'نبص على الفاعل', d:'She = <b>third person singular</b> (هي، مفرد).' },
          { t:'نطبّق القاعدة', d:'مع he/she/it بنزوّد <b>-es</b> للفعل go → <b>goes</b>.' },
          { t:'نتأكد من الجملة', d:'She <b>goes</b> to school every day. ✔' }
        ],
        final:'goes — لأن الفاعل She مفرد غائب، والقاعدة بتزوّد s/es للفعل.',
        simpler:'القاعدة بسيطة: لو تقدر تحط مكان الفاعل "he" أو "she" أو "it"، زوّد s على الفعل. جرّب: He (play) → plays. They (play) → play. لاحظ إن الجمع مش بياخد s.',
        practice:{ q:'Choose: They ____ football on Friday. (plays / play)', hint:'They = جمع، مش مفرد غائب.', answer:'play' }
      }
    }
  },

  lang: {
    math: {
      5: {
        q:'Find: 2/3 + 1/4',
        idea:'To add fractions with <b>different denominators</b>, first make the denominators the same using the least common multiple (LCM). Then add the numerators only and keep the denominator.',
        required:'Add two fractions with unlike denominators and give the answer in simplest form.',
        given:['First fraction: 2/3','Second fraction: 1/4','Operation: addition'],
        keywords:['common denominator','LCM','simplest form'],
        steps:[
          { t:'Find the LCM', d:'Denominators are 3 and 4 → LCM = <b>12</b>.' },
          { t:'Convert 2/3', d:'2/3 = (2×4)/(3×4) = <b>8/12</b>.' },
          { t:'Convert 1/4', d:'1/4 = (1×3)/(4×3) = <b>3/12</b>.' },
          { t:'Add the numerators', d:'8/12 + 3/12 = <b>11/12</b>.' },
          { t:'Simplify', d:'11 is prime and does not divide 12 → already in simplest form.' }
        ],
        final:'11/12',
        simpler:'Think of a chocolate bar. 2/3 means you ate 2 of 3 pieces. To add 1/4, cut both bars into 12 small pieces: 2/3 = 8 pieces, 1/4 = 3 pieces. 8 + 3 = 11 pieces out of 12 → 11/12.',
        practice:{ q:'Find: 3/5 + 1/2', hint:'The LCM of 5 and 2 is 10.', answer:'6/10 + 5/10 = 11/10 = 1 1/10' }
      },
      6: {
        q:'What is 20% of 150?',
        idea:'A percentage is a fraction out of 100. So 20% = 20/100 = 0.2. To find a percentage of a number, multiply the number by that decimal.',
        required:'Find the value of a percentage of a whole number.',
        given:['Percentage: 20%','Number: 150'],
        keywords:['percent','of','decimal'],
        steps:[
          { t:'Convert to decimal', d:'20% = 20/100 = <b>0.2</b>.' },
          { t:'Multiply', d:'0.2 × 150 = <b>30</b>.' },
          { t:'Check mentally', d:'10% of 150 = 15, so 20% = 15 × 2 = <b>30</b>. ✔' }
        ],
        final:'30',
        simpler:'10% is easy: just move the decimal one place. 10% of 150 = 15. Since 20% is double 10%, the answer is 15 × 2 = 30.',
        practice:{ q:'What is 25% of 80?', hint:'25% is one quarter, so divide by 4.', answer:'80 ÷ 4 = 20' }
      }
    },
    science: {
      5: {
        q:'Why do plants need sunlight?',
        idea:'Plants make their own food through <b>photosynthesis</b>. They take water from the roots and carbon dioxide from the air, and use <b>light energy</b> to turn them into glucose (sugar) and oxygen.',
        required:'Explain the role of sunlight in plant life.',
        given:['Plants make their own food','The process is photosynthesis','It happens in the leaves (chloroplasts)'],
        keywords:['photosynthesis','chlorophyll','carbon dioxide','oxygen'],
        steps:[
          { t:'Name the process', d:'Plants carry out <b>photosynthesis</b> inside the chloroplasts of the leaf.' },
          { t:'List the inputs', d:'water + carbon dioxide + <b>sunlight</b>.' },
          { t:'Explain the role of light', d:'Light supplies the <b>energy</b> that drives the reaction. Without it, no reaction happens.' },
          { t:'Link to the result', d:'No light → the plant cannot make food, turns yellow, stops growing, and releases no oxygen.' }
        ],
        final:'Sunlight provides the energy for photosynthesis; without it a plant cannot make its own food and cannot survive.',
        simpler:'Imagine the plant as a small kitchen. The ingredients are water and carbon dioxide. But a kitchen needs heat to cook. Sunlight is that heat. Without it, the ingredients just sit there and no food is made.',
        practice:{ q:'Which gas do plants release during photosynthesis?', hint:'The gas we breathe in.', answer:'Oxygen' }
      },
      6: {
        q:'What is the difference between a plant cell and an animal cell?',
        idea:'Both are the building units of living things, but a plant cell has three extra parts: a <b>cell wall</b>, <b>chloroplasts</b>, and a <b>large vacuole</b>.',
        required:'Compare two cell types and state the differences.',
        given:['Plant cell','Animal cell','Both have a membrane, nucleus and cytoplasm'],
        keywords:['cell wall','chloroplast','vacuole','cell membrane'],
        steps:[
          { t:'Start with what is shared', d:'Both have a <b>cell membrane</b>, a <b>nucleus</b>, <b>cytoplasm</b> and mitochondria.' },
          { t:'Add the plant-only parts', d:'A <b>cell wall</b> of cellulose gives a fixed shape, and <b>chloroplasts</b> contain chlorophyll for photosynthesis.' },
          { t:'Add the third difference', d:'A <b>large vacuole</b> stores water and keeps the cell firm.' },
          { t:'Conclude', d:'That is why plant cells look box-like and rigid, while animal cells are rounder and more flexible.' }
        ],
        final:'A plant cell has a cell wall, chloroplasts and a large vacuole; an animal cell does not.',
        simpler:'Think of a plant cell as a house with an outer wall (cell wall), a solar kitchen (chloroplasts) and a big water tank (vacuole). An animal cell is a house with none of those, but with the same rooms and electricity inside.',
        practice:{ q:'Which organelle releases energy from food?', hint:'Its name starts with "mito".', answer:'The mitochondrion (plural: mitochondria)' }
      }
    },
    english: {
      5: {
        q:'Choose: She ____ to school every day. (go / goes)',
        idea:'In the <b>present simple</b>, when the subject is he, she or it, we add <b>-s / -es</b> to the verb. With I, you, we and they the verb stays the same.',
        required:'Choose the correct present-simple verb form.',
        given:['Subject: She (third person singular)','Time: every day → present simple','Verb: go'],
        keywords:['present simple','third person','+s'],
        steps:[
          { t:'Spot the tense', d:'"every day" signals a routine → <b>present simple</b>.' },
          { t:'Check the subject', d:'She = <b>third person singular</b>.' },
          { t:'Apply the rule', d:'Add <b>-es</b> to go → <b>goes</b>.' },
          { t:'Read the sentence', d:'She <b>goes</b> to school every day. ✔' }
        ],
        final:'goes — because the subject "She" is third person singular.',
        simpler:'Simple rule: if you can replace the subject with he, she or it, add s to the verb. He plays. They play. Notice that plural subjects take no s.',
        practice:{ q:'Choose: They ____ football on Friday. (plays / play)', hint:'"They" is plural, not third person singular.', answer:'play' }
      }
    },
    ict: {
      5: {
        q:'What is the difference between hardware and software?',
        idea:'<b>Hardware</b> is every physical part of a computer you can touch. <b>Software</b> is the set of programs and instructions that tell the hardware what to do.',
        required:'Explain the difference between physical parts and programs.',
        given:['A computer has physical parts','A computer has programs','Both work together'],
        keywords:['hardware','software','operating system'],
        steps:[
          { t:'Define hardware', d:'Any <b>physical</b> part: screen, keyboard, mouse, processor.' },
          { t:'Define software', d:'Any <b>program</b> running on the device: Windows, a drawing app, a game.' },
          { t:'Explain the relation', d:'Software needs hardware to run on, and hardware without software is lifeless.' }
        ],
        final:'Hardware is the physical parts you can touch; software is the programs that make them work. They need each other.',
        simpler:'Hardware is like your body: hands, legs, eyes. Software is like your thoughts and orders that tell your body what to do. A body without thoughts does nothing, and thoughts without a body cannot move.',
        practice:{ q:'Are the keyboard and mouse hardware or software?', hint:'Ask yourself: can you touch them?', answer:'Hardware, because they are physical parts.' }
      }
    }
  }
};

/* استرجاع إجابة تجريبية حسب النظام والمادة والصف */
function getMock(system, subject, grade){
  const bag = MOCKS[system] || MOCKS.ar;
  let node = (bag[subject] || (MOCKS.ar[subject])) || null;
  if(!node) return null;
  if(node[grade]) return node[grade];
  const firstKey = Object.keys(node)[0];
  return node[firstKey];
}


/* تحويل الإجابة التجريبية لشكل رد السيرفر */
function fromMock(m){
  return {
    lesson_idea: m.idea,
    question_breakdown: { required: m.required, given: m.given, keywords: m.keywords },
    solution_steps: m.steps.map(s => ({ title: s.t, detail: s.d })),
    final_answer: m.final,
    encouragement: '',
    practice_question: { question: m.practice.q, hint: m.practice.hint, answer: m.practice.answer }
  };
}
