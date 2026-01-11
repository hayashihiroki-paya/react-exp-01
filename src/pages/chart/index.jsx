import React from "react";
import styles from "./style.module.scss";
import Header from "../../layout/Header";
import SideBar from "../../layout/SideBar";
import Chart from "../../components/Chart";
import News from "../../components/News";

const Chart = () => {
  return (
    <>
      <Header />
      <div className={styles.home}>
        <SideBar />
        <div className={styles.contents}>
          <News />
          <Chart />
        </div>
      </div>
    </>
  );
};

export default Home; 