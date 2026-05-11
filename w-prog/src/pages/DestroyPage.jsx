import { Header } from "../components/header/Header";
import { Footer } from "../components/footer/Footer";
import { useContext } from "react";
import { AppContext } from "../App";
import styles from "./DestroyPage.module.css"; // создайте файл стилей при необходимости

export const DestroyPage = () => {
    const { destroyList, setDestroyList } = useContext(AppContext);
    const emptyState = <div>Список пуст</div>;

    const handleRemove = (id) => {
        setDestroyList(prev => prev.filter(item => item.id !== id));
    };

    return (
        <>
            <Header />
            <main style={{ padding: '20px' }}>
                <h2>Уничтожение астероидов</h2>
                {destroyList.length === 0 ? emptyState : (
                    <ul className={styles.list}>
                        {destroyList.map(item => (
                            <li key={item.id} className={styles.item}>
                                <span>{item.name}</span>
                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className={styles.removeBtn}
                                    aria-label={`Удалить ${item.name} из списка`}
                                >
                                    ✕
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </main>
            <Footer />
        </>
    );
};