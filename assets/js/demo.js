document.addEventListener('DOMContentLoaded', () => {
    const tickerCards = document.querySelectorAll('.ticker-card');
    const tickerData = [
        { label: 'طلای ۱۸ عیار', price: '۲,۸۵۰,۰۰۰', change: '↑ +۱.۲٪', trend: 'positive' },
        { label: 'دلار آمریکا', price: '۴۲,۳۵۰', change: '↓ -۰.۶٪', trend: 'negative' },
        { label: 'بیت‌کوین', price: '$۶۵,۴۲۰', change: '↑ +۰.۸٪', trend: 'positive' },
        { label: 'سکه امامی', price: '۱۶,۵۰۰,۰۰۰', change: '↑ +۰.۹٪', trend: 'positive' },
        { label: 'اتریوم', price: '$۳,۰۷۰', change: '↑ +۱.۱٪', trend: 'positive' },
        { label: 'یورو', price: '۴۴,۲۱۰', change: '↓ -۰.۴٪', trend: 'negative' },
        { label: 'نقره', price: '۲۹,۰۰۰', change: '↑ +۰.۳٪', trend: 'positive' },
        { label: 'پوند انگلیس', price: '۵۳,۴۴۰', change: '↑ +۰.۲٪', trend: 'positive' }
    ];
    let tickerIndex = 0;

    const updateTicker = () => {
        tickerCards.forEach((card, index) => {
            const data = tickerData[(tickerIndex + index) % tickerData.length];
            card.querySelector('.ticker-label').textContent = data.label;
            card.querySelector('.ticker-price').textContent = data.price;
            const change = card.querySelector('.ticker-change');
            change.textContent = data.change;
            change.classList.toggle('positive', data.trend === 'positive');
            change.classList.toggle('negative', data.trend === 'negative');
        });
        tickerIndex = (tickerIndex + 1) % tickerData.length;
    };

    updateTicker();
    setInterval(updateTicker, 2200);

    const counters = document.querySelectorAll('[data-target]');

    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (Number.isNaN(target)) {
            return;
        }
        const duration = 1600;
        const step = Math.max(Math.floor(target / (duration / 50)), 1);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = new Intl.NumberFormat('fa-IR').format(target);
                clearInterval(timer);
                return;
            }
            element.textContent = new Intl.NumberFormat('fa-IR').format(current);
        }, 50);
    };

    counters.forEach((counter, index) => {
        setTimeout(() => animateCounter(counter), index * 200);
    });
});

