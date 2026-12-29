package com.maqam.academy;

import android.app.*;
import android.os.*;
import android.graphics.Color;
import android.view.*;
import android.widget.*;
import android.content.res.ColorStateList;
import java.util.*;

public class MainActivity extends Activity {
    private final int green=Color.rgb(7,59,50), gold=Color.rgb(181,139,35);
    private LinearLayout root, body;
    private CountDownTimer practiceTimer;
    private TextView timerLabel;
    private boolean timerRunning=false;

    private final String[] names={"مقدمة: ما المقامات؟","مقام البياتي","مقام الرست","مقام الحجاز","مقام النهاوند","مقام الكرد","مقام الصبا","مقام العجم"};
    private final String[] descriptions={
      "المقامات أساليب نغمية تساعد على تحسين جمال الأداء، ولا تُغني أبداً عن أحكام التجويد وصحة التلاوة.",
      "البياتي: مقام دافئ شائع. تعرّف إلى طابعه بالسماع الهادئ، ثم لاحظ حركة الجملة والعودة إلى نغمة الاستقرار.",
      "الرست: مقام متزن. تدرب على سماع درجاته والتمييز بين القرار والجواب دون استعجال.",
      "الحجاز: له طابع شرقي مميز. تعلمه بالمقارنة السمعية مع عدم تغيير مخارج الحروف لأجل اللحن.",
      "النهاوند: مقام مرن. ابدأ بجمل تعليمية قصيرة خارج التلاوة، ثم استمع إلى أمثلة موثوقة.",
      "الكرد: مدخل مناسب لفهم المسافات النغمية. ركز على الاستماع الدقيق والتدرج.",
      "الصبا: يحتاج إلى إنصات وتوجيه. لا تحاول تقليد الأداء القوي أو الضغط على الحنجرة.",
      "العجم: طابعه مشرق. تدرب على تمييز درجاته من خلال أمثلة موسيقية تعليمية مبسطة."
    };
    private final String[] goals={
      "فهم معنى المقام والفرق بين تحسين الصوت وأحكام التجويد.",
      "تمييز الطابع العام للبياتي عند الاستماع.",
      "التعرف على الاستقرار والصعود والعودة في الرست.",
      "ملاحظة الطابع السمعي للحجاز دون تكلف.",
      "تمييز الجمل القصيرة ذات طابع النهاوند.",
      "الانتباه إلى المسافات بين الدرجات.",
      "التعلم الهادئ مع مراعاة سلامة الصوت.",
      "التعرف على الطابع العام للعجم."
    };

    @Override public void onCreate(Bundle state){super.onCreate(state);showHome();}
    @Override protected void onDestroy(){if(practiceTimer!=null)practiceTimer.cancel();super.onDestroy();}

    private TextView text(String value,int size,int color){
      TextView t=new TextView(this);t.setText(value);t.setTextSize(size);t.setTextColor(color);
      t.setGravity(Gravity.CENTER);t.setPadding(16,12,16,12);return t;
    }
    private void base(String title){
      root=new LinearLayout(this);root.setOrientation(1);root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
      root.setBackgroundColor(Color.rgb(248,247,241));
      TextView header=text("✦ أكاديمية مقام القرآنية ✦\n"+title,21,Color.WHITE);
      header.setBackgroundColor(green);root.addView(header);
      ScrollView scroll=new ScrollView(this);body=new LinearLayout(this);body.setOrientation(1);
      body.setPadding(16,12,16,24);scroll.addView(body);
      root.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));setContentView(root);
    }
    private void button(String label,Runnable action){
      Button b=new Button(this);b.setText(label);b.setTextColor(Color.WHITE);
      b.setBackgroundTintList(ColorStateList.valueOf(green));
      LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2);p.setMargins(3,5,3,5);
      body.addView(b,p);b.setOnClickListener(v->action.run());
    }
    private int completedCount(){
      int count=0;for(int i=0;i<names.length;i++)if(getPreferences(0).getBoolean("lesson"+i,false))count++;return count;
    }
    private void showHome(){
      base("رحلتك في تعلم المقامات");
      int done=completedCount();
      body.addView(text("ابدأ من الصفر، وتقدم بالاستماع والتدريب الهادئ.",18,green));
      body.addView(text("تقدمك: "+done+" من "+names.length+" دروس",17,gold));
      ProgressBar progress=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
      progress.setMax(names.length);progress.setProgress(done);
      body.addView(progress,new LinearLayout.LayoutParams(-1,18));
      button("جلسة تدريب يومية – 5 دقائق",()->practice());
      button("اختبار قصير",()->quiz());
      for(int i=0;i<names.length;i++){
        final int index=i;boolean finished=getPreferences(0).getBoolean("lesson"+i,false);
        button((finished?"✓ ":"")+(i+1)+" – "+names[i],()->lesson(index));
      }
      button("إعادة ضبط تقدم الدروس",()->confirmReset());
      body.addView(text("تنبيه علمي: المقامات ليست بديلاً عن التجويد. صحة الحروف وأحكام التلاوة مقدمة على أي تحسين لحني، والتلقي يكون على يد معلم مؤهل.",14,Color.DKGRAY));
    }
    private void lesson(int index){
      base(names[index]);
      body.addView(text(descriptions[index],19,green));
      body.addView(text("هدف الدرس",17,gold));
      body.addView(text(goals[index],16,Color.DKGRAY));
      body.addView(text("خطوات التدريب:\n١- استمع إلى مثال تعليمي موثوق للمقام.\n٢- دوّن ما تلاحظه من حركة النغمات.\n٣- تدرب بصوت مريح ومن دون ضغط.\n٤- لا تطبق أي تغيير لحني يخل بصحة التلاوة.\n٥- اعرض قراءتك على معلم متقن.",16,Color.DKGRAY));
      boolean done=getPreferences(0).getBoolean("lesson"+index,false);
      button(done?"تم إكمال هذا الدرس ✓":"تسجيل إكمال الدرس",()->{
        getPreferences(0).edit().putBoolean("lesson"+index,true).apply();
        Toast.makeText(this,"تم حفظ تقدمك على هذا الجهاز",Toast.LENGTH_SHORT).show();showHome();
      });
      button("رجوع للرئيسية",()->showHome());
    }
    private void practice(){
      base("جلسة تدريب هادئة");
      body.addView(text("خمس دقائق للتعلم الواعي، لا لسرعة الأداء. اختر مكاناً هادئاً واجعل صوتك مرتاحاً.",18,green));
      timerLabel=text("05:00",34,gold);body.addView(timerLabel);
      button("بدء جلسة 5 دقائق",()->startTimer());
      button("إيقاف / إعادة ضبط",()->resetTimer());
      body.addView(text("تقسيم مقترح للجلسة:\n• دقيقة: استماع مركز.\n• دقيقتان: تمييز الطابع النغمي.\n• دقيقة: ترديد تدريبي مريح خارج التلاوة.\n• دقيقة: مراجعة ما تعلمته.",16,Color.DKGRAY));
      button("رجوع للرئيسية",()->{resetTimer();showHome();});
    }
    private void startTimer(){
      if(timerRunning)return;
      timerRunning=true;
      practiceTimer=new CountDownTimer(300000,1000){
        public void onTick(long ms){if(timerLabel!=null)timerLabel.setText(String.format(Locale.US,"%02d:%02d",ms/60000,(ms%60000)/1000));}
        public void onFinish(){timerRunning=false;if(timerLabel!=null)timerLabel.setText("أحسنت!");Toast.makeText(MainActivity.this,"انتهت جلسة التدريب",Toast.LENGTH_LONG).show();}
      }.start();
    }
    private void resetTimer(){
      if(practiceTimer!=null)practiceTimer.cancel();practiceTimer=null;timerRunning=false;
      if(timerLabel!=null)timerLabel.setText("05:00");
    }
    private void confirmReset(){
      new AlertDialog.Builder(this).setTitle("إعادة ضبط التقدم")
        .setMessage("هل تريد مسح علامات إكمال الدروس على هذا الجهاز؟")
        .setNegativeButton("إلغاء",null).setPositiveButton("مسح", (d,w)->{
          getPreferences(0).edit().clear().apply();showHome();
        }).show();
    }
    private void quiz(){
      base("اختبار المبتدئين");
      final String[] questions={"ما الأولوية في تلاوة القرآن؟","هل المقامات بديل عن التجويد؟","ما الطريقة الأنسب للمبتدئ؟","ماذا تفعل إذا أثر اللحن على مخارج الحروف؟"};
      final String[][] options={
        {"صحة الحروف وأحكام التجويد","اللحن فقط","سرعة الأداء"},
        {"لا، إطلاقاً","نعم","أحياناً"},
        {"التدرج والسماع مع معلم مؤهل","الضغط على الصوت","التقليد دون فهم"},
        {"أترك اللحن وأصحح التلاوة","أستمر كما أنا","أرفع صوتي"}
      };
      final int[] correct={0,0,0,0};
      final int[] score={0},index={0};
      TextView question=text("",19,green);body.addView(question);
      RadioGroup group=new RadioGroup(this);body.addView(group);
      Button next=new Button(this);next.setText("التالي");body.addView(next);
      Runnable render=()->{
        question.setText("السؤال "+(index[0]+1)+" من "+questions.length+"\n"+questions[index[0]]);
        group.clearCheck();group.removeAllViews();
        for(int i=0;i<options[index[0]].length;i++){
          RadioButton rb=new RadioButton(this);rb.setId(View.generateViewId());rb.setText(options[index[0]][i]);rb.setTag(i);group.addView(rb);
        }
      };
      render.run();
      next.setOnClickListener(v->{
        int checked=group.getCheckedRadioButtonId();
        if(checked==-1){Toast.makeText(this,"اختر إجابة أولاً",Toast.LENGTH_SHORT).show();return;}
        RadioButton selected=group.findViewById(checked);
        if(selected!=null&&(Integer)selected.getTag()==correct[index[0]])score[0]++;
        index[0]++;
        if(index[0]>=questions.length){
          base("نتيجة الاختبار");
          body.addView(text("نتيجتك: "+score[0]+" من "+questions.length,25,green));
          body.addView(text(score[0]==4?"ممتاز! حافظ على التعلم المتدرج.":"أحسنت المحاولة. راجع الدروس ثم أعد الاختبار.",17,Color.DKGRAY));
          button("إعادة الاختبار",()->quiz());button("الرئيسية",()->showHome());
        }else render.run();
      });
    }
}
