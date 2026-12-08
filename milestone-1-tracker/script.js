(() => {
    const STORAGE_KEY = "daybook_transactions_v1";
    const THEME_KEY = "daybook_theme_v1";

    let transactions = [];

    const form = document.getElementById("transaction-form");
    const descriptionInput = document.getElementById("description");
    const amountInput = document.getElementById("amount");
    const typeInput = document.getElementById("type");
    const categoryInput = document.getElementById("category");
    const dateInput = document.getElementById("date");
    const filterTypeSelect = document.getElementById("filter-type");

    const descriptionError = document.getElementById("description-error");
    const amountError = document.getElementById("amount-error");
    const categoryError = document.getElementById("category-error");
    const dateError = document.getElementById("date-error");

    const totalIncomeEl = document.getElementById("total-income");
    const totalExpenseEl = document.getElementById("total-expense");
    const netBalanceEl = document.getElementById("net-balance");
    const entryCountEl = document.getElementById("entry-count");
    const transactionListEl = document.getElementById("transaction-list");
    const emptyStateEl = document.getElementById("empty-state");

    const themeToggleBtn = document.getElementById("theme-toggle");
    const exportBtn = document.getElementById("export-btn");

    const getTodayString = () => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const dd = String(today.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    };

    const formatCurrency = (value) => {
        const absValue = Math.abs(value).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
        return `${value < 0 ? "-" : ""}₹${absValue}`;
    };

    const loadTransactions = () => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            transactions = saved ? JSON.parse(saved) : [];
        } catch {
            transactions = [];
        }
    };

    const saveTransactions = () => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
        } catch (err) {
            console.warn("Unable to save to localStorage:", err);
        }
    };

    const applyTheme = (theme) => {
        document.documentElement.setAttribute("data-theme", theme);
        if (themeToggleBtn) {
            themeToggleBtn.textContent = theme === "dark" ? "Day Mode" : "Night Mode";
        }
    };

    const initTheme = () => {
        try {
            const savedTheme = window.localStorage.getItem(THEME_KEY) || "light";
            applyTheme(savedTheme);
        } catch {
            applyTheme("light");
        }
    };

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            try {
                window.localStorage.setItem(THEME_KEY, next);
            } catch { }
            applyTheme(next);
        });
    }

    const clearErrors = () => {
        descriptionError.textContent = "";
        amountError.textContent = "";
        categoryError.textContent = "";
        dateError.textContent = "";
    };

    const validateForm = () => {
        clearErrors();
        let isValid = true;

        const description = descriptionInput.value.trim();
        const amount = parseFloat(amountInput.value);
        const category = categoryInput.value;
        const date = dateInput.value;

        if (!description) {
            descriptionError.textContent = "Please enter a short description.";
            isValid = false;
        }

        if (Number.isNaN(amount) || amount <= 0) {
            amountError.textContent = "Enter an amount greater than 0.";
            isValid = false;
        }

        if (!category) {
            categoryError.textContent = "Please choose a category.";
            isValid = false;
        }

        if (!date) {
            dateError.textContent = "Please select a valid date.";
            isValid = false;
        }

        return isValid;
    };

    const updateSummary = () => {
        const { income, expense } = transactions.reduce(
            (acc, item) => {
                if (item.type === "income") {
                    acc.income += Number(item.amount);
                } else {
                    acc.expense += Number(item.amount);
                }
                return acc;
            },
            { income: 0, expense: 0 }
        );

        const balance = income - expense;

        totalIncomeEl.textContent = formatCurrency(income);
        totalExpenseEl.textContent = formatCurrency(expense);
        netBalanceEl.textContent = formatCurrency(balance);

        netBalanceEl.classList.remove("positive", "negative");
        if (balance > 0) netBalanceEl.classList.add("positive");
        if (balance < 0) netBalanceEl.classList.add("negative");
    };

    const renderTransactions = () => {
        const filter = filterTypeSelect ? filterTypeSelect.value : "all";
        const visibleTransactions = transactions.filter((item) =>
            filter === "all" ? true : item.type === filter
        );

        if (entryCountEl) {
            const count = visibleTransactions.length;
            entryCountEl.textContent = `${count} ${count === 1 ? "entry" : "entries"} shown`;
        }

        transactionListEl.innerHTML = "";

        if (visibleTransactions.length === 0) {
            emptyStateEl.style.display = "block";
            return;
        }

        emptyStateEl.style.display = "none";

        visibleTransactions.forEach(({ id, description, amount, type, category, date }) => {
            const li = document.createElement("li");
            li.className = `transaction-item ${type}`;

            const sign = type === "income" ? "+" : "-";
            const amountClass = type === "income" ? "positive" : "negative";

            li.innerHTML = `
        <div class="item-details">
          <span class="item-title"></span>
          <div class="item-meta">
            <span class="badge ${type}">${category}</span>
            <span>${date}</span>
          </div>
        </div>
        <div class="item-actions">
          <span class="item-amount ${amountClass}">${sign}${formatCurrency(Number(amount))}</span>
          <button type="button" class="delete-btn" data-id="${id}" aria-label="Remove entry">
            Remove
          </button>
        </div>
      `;

            li.querySelector(".item-title").textContent = description;
            transactionListEl.appendChild(li);
        });
    };

    const refreshUI = () => {
        updateSummary();
        renderTransactions();
    };

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!validateForm()) return;

            const newTransaction = {
                id: Date.now().toString(),
                description: descriptionInput.value.trim(),
                amount: parseFloat(amountInput.value),
                type: typeInput.value,
                category: categoryInput.value,
                date: dateInput.value,
            };

            transactions = [newTransaction, ...transactions];
            saveTransactions();
            refreshUI();

            form.reset();
            dateInput.value = getTodayString();
        });
    }

    if (transactionListEl) {
        transactionListEl.addEventListener("click", (event) => {
            const deleteBtn = event.target.closest(".delete-btn");
            if (!deleteBtn) return;

            const { id } = deleteBtn.dataset;
            transactions = transactions.filter((item) => item.id !== id);
            saveTransactions();
            refreshUI();
        });
    }

    if (filterTypeSelect) {
        filterTypeSelect.addEventListener("change", renderTransactions);
    }

    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            if (transactions.length === 0) return;

            const headers = ["ID", "Description", "Amount", "Type", "Category", "Date"];
            const rows = transactions.map((t) => [
                t.id,
                `"${t.description.replace(/"/g, '""')}"`,
                Number(t.amount).toFixed(2),
                t.type,
                t.category,
                t.date,
            ]);

            const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `daybook_${getTodayString()}.csv`;
            link.click();
            URL.revokeObjectURL(url);
        });
    }

    const initApp = () => {
        initTheme();
        if (dateInput && !dateInput.value) {
            dateInput.value = getTodayString();
        }
        loadTransactions();
        refreshUI();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initApp);
    } else {
        initApp();
    }
})();