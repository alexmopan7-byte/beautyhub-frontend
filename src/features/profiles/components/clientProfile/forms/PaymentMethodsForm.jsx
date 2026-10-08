import { CreditCard } from "lucide-react";
import shared from "./FormStyles.module.css";
import style from "./PaymentMethodsForm.module.css";

export function PaymentMethodsForm({ cards, onClose }) {
    return (
        <div className={shared.formContainer}>
            {cards.map((card) => (
                <div
                    key={card.id}
                    className={`${shared.formGroup} ${style.paymentCard}`}
                >
                    <div className={style.cardInfoBlock}>
                        <CreditCard size={24} color="var(--color-primary)" />
                        <div className={style.cardDetails}>
                            <p>
                                {card.brand} •••• {card.lastFour}
                            </p>
                            <p className={style.expiryText}>
                                Expira {card.expiryDate}
                            </p>
                        </div>
                    </div>

                    {card.isDefault && (
                        <span className={style.principalBadge}>Principal</span>
                    )}
                </div>
            ))}

            <button
                type="button"
                className={`${shared.btn} ${shared.btnPrimary} ${shared.uMarginTop}`}
            >
                + Añadir Nueva Tarjeta
            </button>
        </div>
    );
}
