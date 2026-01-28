
const { createI18n } = VueI18n;

const messages = {
    ru: {
        appTitle: 'Трекер привычек',
        addHabitPlaceholder: 'Введите новую привычку...',
        addHabitButton: 'Добавить привычку',
        completeToday: 'Выполнить сегодня',
        streak: 'Серия',
        days: 'дней',
        categories: {
            health: 'Здоровье',
            sport: 'Спорт',
            education: 'Образование',
            productivity: 'Продуктивность',
            other: 'Другое'
        },
        weekdays: {
            short: {
                mon: 'Пн',
                tue: 'Вт',
                wed: 'Ср',
                thu: 'Чт',
                fri: 'Пт',
                sat: 'Сб',
                sun: 'Вс'
            },
            full: {
                mon: 'Понедельник',
                tue: 'Вторник',
                wed: 'Среда',
                thu: 'Четверг',
                fri: 'Пятница',
                sat: 'Суббота',
                sun: 'Воскресенье'
            }
        },
        filters: {
            all: 'Все',
            active: 'Активные',
            completed: 'Завершенные'
        },
        stats: {
            total: 'Всего привычек',
            completed: 'Выполнено',
            streak: 'Макс. серия'
        },
        emptyState: {
            title: 'Нет привычек',
            message: 'Добавьте свою первую привычку, используя форму выше'
        },
        instructions: {
            title: 'Как использовать трекер',
            clickDay: 'Нажмите на день недели, чтобы отметить привычку выполненной',
            completeButton: 'Используйте кнопку "Выполнить сегодня" для быстрого отслеживания',
            longerStreak: 'Чем дольше вы поддерживаете серию, тем сильнее привычка закрепляется'
        }
    },
    en: {
        appTitle: 'Habit Tracker',
        addHabitPlaceholder: 'Enter a new habit...',
        addHabitButton: 'Add Habit',
        completeToday: 'Complete Today',
        streak: 'Streak',
        days: 'days',
        categories: {
            health: 'Health',
            sport: 'Sport',
            education: 'Education',
            productivity: 'Productivity',
            other: 'Other'
        },
        weekdays: {
            short: {
                mon: 'Mon',
                tue: 'Tue',
                wed: 'Wed',
                thu: 'Thu',
                fri: 'Fri',
                sat: 'Sat',
                sun: 'Sun'
            },
            full: {
                mon: 'Monday',
                tue: 'Tuesday',
                wed: 'Wednesday',
                thu: 'Thursday',
                fri: 'Friday',
                sat: 'Saturday',
                sun: 'Sunday'
            }
        },
        filters: {
            all: 'All',
            active: 'Active',
            completed: 'Completed'
        },
        stats: {
            total: 'Total Habits',
            completed: 'Completed',
            streak: 'Max Streak'
        },
        emptyState: {
            title: 'No Habits',
            message: 'Add your first habit using the form above'
        },
        instructions: {
            title: 'How to use the tracker',
            clickDay: 'Click on a weekday to mark the habit as completed',
            completeButton: 'Use the "Complete Today" button for quick tracking',
            longerStreak: 'The longer you maintain a streak, the stronger the habit becomes'
        }
    }
};

const i18n = createI18n({
    locale: 'ru', 
    fallbackLocale: 'en',
    messages
});