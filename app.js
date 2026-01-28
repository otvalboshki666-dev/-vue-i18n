
const { createApp } = Vue;

const app = createApp({
    data() {
        return {

            habits: [
                { 
                    id: 1, 
                    name: 'Пить воду', 
                    category: 'health',
                    streak: 7,
                    completedDays: [0, 1, 2, 3, 6]
                },
                { 
                    id: 2, 
                    name: 'Утренняя зарядка', 
                    category: 'sport',
                    streak: 3,
                    completedDays: [1, 2, 6]
                },
                { 
                    id: 3, 
                    name: 'Чтение книги', 
                    category: 'education',
                    streak: 10,
                    completedDays: [0, 1, 2, 3, 4, 5, 6]
                },
                { 
                    id: 4, 
                    name: 'Планирование дня', 
                    category: 'productivity',
                    streak: 5,
                    completedDays: [0, 2, 3, 4]
                }
            ],
            newHabitName: '',
            newHabitCategory: 'health',
            filter: 'all',
            weekDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
            currentDay: new Date().getDay() === 0 ? 6 : new Date().getDay() - 1, 
            nextId: 5
        };
    },
    computed: {
        currentLocale() {
            return this.$i18n.locale;
        },
        
        filteredHabits() {
            if (this.filter === 'active') {
                return this.habits.filter(habit => habit.completedDays.length < 7);
            } else if (this.filter === 'completed') {
                return this.habits.filter(habit => habit.completedDays.length > 0);
            }
            return this.habits;
        },
        

        completedHabitsCount() {
            return this.habits.filter(habit => habit.completedDays.includes(this.currentDay)).length;
        },
        

        longestStreak() {
            if (this.habits.length === 0) return 0;
            return Math.max(...this.habits.map(habit => habit.streak));
        }
    },
    methods: {

        addHabit() {
            if (this.newHabitName.trim() === '') return;
            
            const newHabit = {
                id: this.nextId++,
                name: this.newHabitName,
                category: this.newHabitCategory,
                streak: 0,
                completedDays: []
            };
            
            this.habits.push(newHabit);
            this.newHabitName = '';
            this.newHabitCategory = 'health';
        },
        

        deleteHabit(id) {
            this.habits = this.habits.filter(habit => habit.id !== id);
        },
        

        toggleHabitDay(habit, dayIndex) {
            const index = habit.completedDays.indexOf(dayIndex);
            
            if (index === -1) {

                habit.completedDays.push(dayIndex);
                this.updateStreak(habit);
            } else {

                habit.completedDays.splice(index, 1);
                this.updateStreak(habit);
            }
        },
        

        completeToday(habit) {
            if (!habit.completedDays.includes(this.currentDay)) {
                habit.completedDays.push(this.currentDay);
                this.updateStreak(habit);
            }
        },
        

        updateStreak(habit) {

            const sortedDays = [...habit.completedDays].sort((a, b) => a - b);
            

            let maxStreak = 0;
            let currentStreak = 0;
            let prevDay = -2;
            
            for (const day of sortedDays) {
                if (day === prevDay + 1) {
                    currentStreak++;
                } else {
                    currentStreak = 1;
                }
                
                maxStreak = Math.max(maxStreak, currentStreak);
                prevDay = day;
            }
            
            habit.streak = maxStreak;
        },
        

        setFilter(filterType) {
            this.filter = filterType;
        },
        

        changeLanguage(locale) {
            this.$i18n.locale = locale;
            localStorage.setItem('habit-tracker-locale', locale);
        }
    },
    mounted() {
        const savedLocale = localStorage.getItem('habit-tracker-locale');
        if (savedLocale && (savedLocale === 'ru' || savedLocale === 'en')) {
            this.$i18n.locale = savedLocale;
        }
        
        this.habits.forEach(habit => this.updateStreak(habit));
    }
});

app.use(i18n);

app.mount('#app');