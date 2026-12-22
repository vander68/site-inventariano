"use client";
import styles from "./observatorio.module.css";
import { downloadCsv } from "./csv";

export default function CsvButton({ header, rows, filename, label = "Baixar dados (CSV)" }) {
  return (
    <button type="button" className={styles.csvBtn} onClick={() => downloadCsv(filename, header, rows)}>
      ↓ {label}
    </button>
  );
}
