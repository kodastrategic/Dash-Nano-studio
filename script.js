const app = {
    views: {},
    init: function() {
        this.views = {
            dashboard: document.getElementById('dashboard-view'),
            tasks: document.getElementById('tasks-view'),
            finance: document.getElementById('finance-view'),
            journal: document.getElementById('journal-view'),
            imageGen: document.getElementById('image-gen-view'),
        };

        this.renderDashboardCards();
        // Set initial view to dashboard
        this.showView('dashboard');
    },

    renderDashboardCards: function() {
        const cardsData = [
            { id: 'tasks', title: 'TAREFAS', thumbnail: 'assets/cards/tasks.jpg', isLarge: false },
            { id: 'finance', title: 'FINANCEIRO', thumbnail: 'assets/cards/finance.jpg', isLarge: false },
            { id: 'journal', title: 'DIÁRIO', thumbnail: 'assets/cards/journal.jpg', isLarge: false },
            { id: 'imageGen', title: 'GERAÇÃO DE IMAGENS', thumbnail: 'assets/cards/image-gen.jpg', isLarge: true },
        ];

        const grid = document.getElementById('dashboard-cards-grid');
        grid.innerHTML = ''; // Clear existing content

        cardsData.forEach(cardData => {
            const card = document.createElement('div');
            card.classList.add('dashboard-card');
            card.style.backgroundImage = `url(${cardData.thumbnail})`;
            if (cardData.isLarge) {
                card.classList.add('large');
                grid.classList.add('has-large-card'); // Add class to grid for layout adjustment
            }
            card.innerHTML = `<span class="card-title">${cardData.title}</span>`;
            card.addEventListener('click', () => this.showView(cardData.id));
            grid.appendChild(card);
        });
    },

    showView: function(viewId) {
        // Hide all views
        for (const key in this.views) {
            if (this.views.hasOwnProperty(key)) {
                this.views[key].classList.remove('active');
            }
        }

        // Show the requested view
        const targetView = this.views[viewId];
        if (targetView) {
            targetView.classList.add('active');
            // Special handling for image generator iframe
            if (viewId === 'imageGen') {
                const iframe = document.getElementById('image-gen-iframe');
                // Ensure iframe is loaded or reloaded if necessary
                if (!iframe.src) {
                    iframe.src = './modules/image-generator/index.html';
                }
                // To make sure iframe content is fully visible on tab switch, ensure the parent element has the correct display styles.
                // This specific logic should be handled by CSS display properties on .module-view.active
            }
        }
    },

    showDashboard: function() {
        this.showView('dashboard');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});