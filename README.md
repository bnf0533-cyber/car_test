# car_test

# מערכת לניהול תור של מרוץ מכוניות

## הסבר על המערכת 
### === המערכת מציגה  נתונים עבור צוות המירוץ ===


• באיזה מרוץ נמצאים (שם המירוץ).

• באיזו הקפה נמצאים, מתוך כמה הקפות בסך הכול.

• כמה רכבים יש במרוץ בסך הכול.

• כמה רכבים כבר סיימו Stop Pit בהקפה הנוכחית.

• אילו רכבים עדיין ממתינים ל-Stop Pit.

• מי הרכב הבא בתור שצריך להיכנס ל-Pit.

• האם אפשר לשלוח לרכב הבא הודעת רדיו מדומה (הדפסה)

• מה קורה כשמחפשים רכב לפי מספר שלא קיים במרוץ — בלי שהתוכנית קורסת.
##


# איך מריצים את הפרוייקט?
## הכנות להרצה 
דבר ראשון אנחנו מבצעים את הפקודה הבאה כדי שהיבוא של הקבצים יהיה תקין
~~~
npm init -y
~~~
לאחר מכן אנחנו נכנסים לקובץ package.json שנוצר ושם משנים את השורה הבאה
~~~
"type": "commonjs",
~~~
לצורה הזאת
~~~
"type": "module",
~~~
#
## ההרצה בפועל
לאחר ששינינו את צורת היבוא אנחנו מריצים בטרמינל את הפקודה הבא 
~~~
node main.js
~~~

#
# מבנה הפרוייקט 
- car_test (התיקייה הראשית)
    - data
        - data.json (קובץ שמכיל את נתוני המירוץ והרכבים)
    - services
        - raceService.js (הקובץ שמכיל בתוכו את  שליפת הנתונים מ API, את הניהול של המערכת, ואת הצגת התור.)
    - utils
        - validator.js (קובץ הוולידציות על המספר על הסיבוב ועל המירוץ.)
    - main.js (הקובץ הראשי של המערכת שאותו מריצים כדי להפעיל את המערכת.)
    - package.json (הקובץ שאחראי על הייבוא התקין של הקבצים.)
    - README.md (.קובץ הסבר על הפרוייקט)

#
# מה שהאפליקציה צריכה להציג

~~~
Pit Stop Queue - Race Team Management System
Race engineer: "Let's check the current queue status on the pit wall."
Loading queue data...
========== PIT STOP QUEUE ==========
Race: Monza Grand Prix
Lap: 34 / 53
Total cars in race: 3
Pit stops completed: 1
Cars waiting for pit stop:
- Car #44 | Driver: Daniel Levi
- Car #7 | Driver: Noa Barak
Next car to enter the pit:
>> Car #44 | Driver: Daniel Levi
=====================================
Radio message to car #44: "Box box box, Daniel Levi, pit this lap!"
--- Search for a car by number ---
Found car #44 | Driver: Daniel Levi | Status: waiting
Error: No car found with number #99 in the current race.
Process completed successfully. The pit wall is up to date.
~~~