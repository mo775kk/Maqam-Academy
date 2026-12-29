package com.maqam.academy;

import android.app.*;
import android.os.*;
import android.graphics.Color;
import android.view.*;
import android.widget.*;
import android.content.*;
import java.util.*;

public class MainActivity extends Activity {
    int green = Color.rgb(7,59,50), gold = Color.rgb(201,162,39);
    LinearLayout root, body;
    String[] names = {"مقدمة: ما المقامات؟","مقام البياتي","مقام الرست","مقام الحجاز","مقام النهاوند","مقام الكرد","مقام الصبا","مقام العجم"};
    String[] desc = {
      "المقامات أساليب نغمية تساعد على تحسين جمال الأداء، ولا تُغني أبداً عن أحكام التجويد وصحة التلاوة.",
      "البياتي: مقام دافئ شائع، ابدأ بالاستماع إلى درجاته بهدوء ثم جرّب الانتقال بينها دون تكلف.",
      "الرست: مقام متزن وقوي. تدرب على ثبات القرار والصعود التدريجي والعودة إلى النغمة الأساسية.",
      "الحجاز: يتميز بطابع شرقي واضح. تعلمه بالسماع والمقارنة ولا تفرض اللحن على ألفاظ القرآن.",
      "النهاوند: مقام مرن قريب في إحساسه من السلم الصغير. تدرب على الجمل القصيرة.",
      "الكرد: مقام واضح وبسيط نسبياً للمبتدئ. ركز على المسافات بين الدرجات.",
      "الصبا: مقام ذو طابع شجي. يحتاج إلى معلم وسماع مضبوط حتى لا تختلط عليك الدرجات.",
      "العجم: مقام مشرق قريب من السلم الكبير. تدرب على النغمات ببطء وراحة."
    };
    @Override public void onCreate(Bundle b){ super.onCreate(b); showHome(); }
    TextView text(String s,int size,int color){ TextView t=new TextView(this); t.setText(s); t.setTextSize(size); t.setTextColor(color); t.setGravity(Gravity.CENTER); t.setPadding(18,14,18,14); return t; }
    void base(String title){
      root=new LinearLayout(this); root.setOrientation(1); root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL); root.setBackgroundColor(Color.rgb(247,245,237));
      TextView head=text("✦ أكاديمية مقام القرآنية ✦\n"+title,22,Color.WHITE); head.setBackgroundColor(green); root.addView(head);
      ScrollView sc=new ScrollView(this); body=new LinearLayout(this); body.setOrientation(1); body.setPadding(16,16,16,24); sc.addView(body); root.addView(sc,new LinearLayout.LayoutParams(-1,0,1));
      setContentView(root);
    }
    void btn(String label,Runnable action){
      Button b=new Button(this); b.setText(label); b.setTextColor(Color.WHITE); b.setBackgroundTintList(android.content.res.ColorStateList.valueOf(green));
      LinearLayout.LayoutParams p=new LinearLayout.LayoutParams(-1,-2); p.setMargins(4,7,4,7); body.addView(b,p); b.setOnClickListener(v->action.run());
    }
    void showHome(){
      base("رحلتك في تعلم المقامات");
      body.addView(text("ابدأ من الصفر، خطوة بخطوة.\nتعلم المقامات يكون بالسماع والتدريب مع الحفاظ على التجويد.",18,green));
      for(int i=0;i<names.length;i++){ final int n=i; btn(names[i],()->lesson(n)); }
      btn("اختبار قصير",()->quiz());
      body.addView(text("تنبيه: المقام تحسين للأداء الصوتي وليس بديلاً عن التجويد. اعرض تلاوتك على معلم مؤهل.",14,Color.DKGRAY));
    }
    void lesson(int n){
      base(names[n]); body.addView(text(desc[n],19,green));
      body.addView(text("تدريب مقترح:\n١- استمع إلى نموذج تعليمي موثوق.\n٢- ردد جملة قصيرة دون ضغط على الحنجرة.\n٣- سجّل صوتك وقارنه بتوجيه معلمك.\n٤- قدّم صحة الحروف وأحكام التجويد على اللحن.",17,Color.DKGRAY));
      btn("تم إكمال الدرس",()->{ getPreferences(0).edit().putBoolean("lesson"+n,true).apply(); Toast.makeText(this,"تم حفظ تقدمك",Toast.LENGTH_SHORT).show(); showHome(); });
      btn("رجوع",()->showHome());
    }
    void quiz(){
      base("اختبار المبتدئين");
      String[] q={"ما الأولوية في تلاوة القرآن؟","هل المقامات بديل عن التجويد؟","كيف تتعلم المقام بأمان؟"};
      String[] a={"صحة الحروف وأحكام التجويد","نعم","بالتدرج والسماع ومعلم مؤهل"};
      String[] choices={"صحة الحروف وأحكام التجويد","اللحن فقط","سرعة الأداء"};
      final int[] score={0}, index={0};
      TextView question=text("",19,green); body.addView(question);
      RadioGroup rg=new RadioGroup(this); body.addView(rg);
      Button next=new Button(this); next.setText("التالي"); body.addView(next);
      Runnable render=()->{ question.setText(q[index[0]]); rg.removeAllViews(); String[] opts=index[0]==1?new String[]{"لا، إطلاقاً","نعم","أحياناً"}:index[0]==2?new String[]{"بالتدرج والسماع ومعلم مؤهل","بالضغط على الصوت","بالتقليد دون فهم"}:choices; for(String c:opts){ RadioButton rb=new RadioButton(this); rb.setId(View.generateViewId()); rb.setText(c); rg.addView(rb); } };
      render.run();
      next.setOnClickListener(v->{ int checked=rg.getCheckedRadioButtonId(); if(checked==-1){Toast.makeText(this,"اختر إجابة",Toast.LENGTH_SHORT).show();return;} RadioButton rb=findViewById(checked); String correct=index[0]==1?"لا، إطلاقاً":index[0]==2?"بالتدرج والسماع ومعلم مؤهل":a[0]; if(rb.getText().toString().equals(correct))score[0]++; index[0]++; if(index[0]>=q.length){ base("نتيجتك"); body.addView(text("حصلت على "+score[0]+" من 3",24,green)); btn("العودة للرئيسية",()->showHome()); } else render.run(); });
    }
}
