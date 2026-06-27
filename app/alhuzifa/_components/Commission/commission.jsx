import Image from "next/image"
import styles from "./commission.module.css"
import world from "./world.png"
export default function Commission() {
    return (
        <>
            <div className={styles.main}>
                <div className={styles.mainContainer}>
                    <div className={styles.content}>
                        <h1>Beyond Commission</h1>
                        <p>The Signature Partners Card is designed to offer value beyond transactions.</p>
                    </div>
                    <div className={styles.grids}>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="24" height="17" viewBox="0 0 24 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 5.1C12.868 5.1 13.7004 5.45821 14.3142 6.09584C14.9279 6.73346 15.2727 7.59826 15.2727 8.5C15.2727 9.40174 14.9279 10.2665 14.3142 10.9042C13.7004 11.5418 12.868 11.9 12 11.9C11.132 11.9 10.2996 11.5418 9.68583 10.9042C9.07208 10.2665 8.72727 9.40174 8.72727 8.5C8.72727 7.59826 9.07208 6.73346 9.68583 6.09584C10.2996 5.45821 11.132 5.1 12 5.1ZM12 0C17.4545 0 22.1127 3.52467 24 8.5C22.1127 13.4753 17.4545 17 12 17C6.54545 17 1.88727 13.4753 0 8.5C1.88727 3.52467 6.54545 0 12 0ZM2.37818 8.5C3.25991 10.3703 4.62906 11.9462 6.32998 13.0484C8.03089 14.1505 9.99534 14.7348 12 14.7348C14.0047 14.7348 15.9691 14.1505 17.67 13.0484C19.3709 11.9462 20.7401 10.3703 21.6218 8.5C20.7401 6.62965 19.3709 5.05382 17.67 3.95164C15.9691 2.84947 14.0047 2.26517 12 2.26517C9.99534 2.26517 8.03089 2.84947 6.32998 3.95164C4.62906 5.05382 3.25991 6.62965 2.37818 8.5Z" fill="#414141" />
                                </svg>

                                <h3>Early access</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>First previews of new collections, launches, and limited editions before they open to the public.</p>
                            </div>
                        </div>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M17 2H15V1C15 0.734784 14.8946 0.48043 14.7071 0.292893C14.5196 0.105357 14.2652 0 14 0C13.7348 0 13.4804 0.105357 13.2929 0.292893C13.1054 0.48043 13 0.734784 13 1V2H7V1C7 0.734784 6.89464 0.48043 6.70711 0.292893C6.51957 0.105357 6.26522 0 6 0C5.73478 0 5.48043 0.105357 5.29289 0.292893C5.10536 0.48043 5 0.734784 5 1V2H3C2.20435 2 1.44129 2.31607 0.87868 2.87868C0.316071 3.44129 0 4.20435 0 5V17C0 17.7956 0.316071 18.5587 0.87868 19.1213C1.44129 19.6839 2.20435 20 3 20H17C17.7956 20 18.5587 19.6839 19.1213 19.1213C19.6839 18.5587 20 17.7956 20 17V5C20 4.20435 19.6839 3.44129 19.1213 2.87868C18.5587 2.31607 17.7956 2 17 2ZM18 17C18 17.2652 17.8946 17.5196 17.7071 17.7071C17.5196 17.8946 17.2652 18 17 18H3C2.73478 18 2.48043 17.8946 2.29289 17.7071C2.10536 17.5196 2 17.2652 2 17V10H18V17ZM18 8H2V5C2 4.73478 2.10536 4.48043 2.29289 4.29289C2.48043 4.10536 2.73478 4 3 4H5V5C5 5.26522 5.10536 5.51957 5.29289 5.70711C5.48043 5.89464 5.73478 6 6 6C6.26522 6 6.51957 5.89464 6.70711 5.70711C6.89464 5.51957 7 5.26522 7 5V4H13V5C13 5.26522 13.1054 5.51957 13.2929 5.70711C13.4804 5.89464 13.7348 6 14 6C14.2652 6 14.5196 5.89464 14.7071 5.70711C14.8946 5.51957 15 5.26522 15 5V4H17C17.2652 4 17.5196 4.10536 17.7071 4.29289C17.8946 4.48043 18 4.73478 18 5V8Z" fill="#414141" />
                                </svg>


                                <h3>Event Invitations</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>Priority invitations to showroom activations, private exhibitions, and curated brand events.</p>
                            </div>
                        </div>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#414141" stroke-width="2" />
                                    <path d="M17.0001 14H17.3521C18.0831 14.0002 18.789 14.2674 19.337 14.7513C19.885 15.2352 20.2374 15.9026 20.3281 16.628L20.7191 19.752C20.7542 20.0334 20.7291 20.3191 20.6455 20.5901C20.5618 20.8611 20.4214 21.1112 20.2337 21.3238C20.046 21.5364 19.8152 21.7066 19.5566 21.8232C19.2981 21.9398 19.0177 22.0001 18.7341 22H5.26606C4.98244 22.0001 4.70206 21.9398 4.44351 21.8232C4.18496 21.7066 3.95416 21.5364 3.76644 21.3238C3.57871 21.1112 3.43835 20.8611 3.35467 20.5901C3.27098 20.3191 3.24589 20.0334 3.28106 19.752L3.67106 16.628C3.76176 15.9022 4.11448 15.2346 4.66289 14.7506C5.21131 14.2667 5.91764 13.9997 6.64906 14H7.00006" stroke="#414141" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>


                                <h3>Relationship Manager</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>A dedicated relationship manager committed to supporting your projects and client collaborations.</p>
                            </div>
                        </div>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 19H19M7 6H8M7 10H8M7 14H8M12 6H13M12 10H13M12 14H13M3 19V3C3 2.46957 3.21071 1.96086 3.58579 1.58579C3.96086 1.21071 4.46957 1 5 1H15C15.5304 1 16.0391 1.21071 16.4142 1.58579C16.7893 1.96086 17 2.46957 17 3V19" stroke="#414141" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>


                                <h3>Private Client Hosting</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>Host your clients privately within our Design Studio for an elevated, personalized experience.</p>
                            </div>
                        </div>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_4723_21057)">
                                        <path d="M5.14314 12.0033V7.49474C5.15653 6.60851 5.34465 5.73363 5.69674 4.92023C6.04883 4.10683 6.55796 3.3709 7.19496 2.75461C7.83196 2.13831 8.5843 1.65377 9.40889 1.32873C10.2335 1.0037 11.1141 0.844569 12.0003 0.860458C12.8865 0.844569 13.7671 1.0037 14.5917 1.32873C15.4163 1.65377 16.1686 2.13831 16.8056 2.75461C17.4426 3.3709 17.9517 4.10683 18.3038 4.92023C18.6559 5.73363 18.844 6.60851 18.8574 7.49474V12.0033M15.4288 21.0033C16.3382 21.0033 17.2102 20.6421 17.8532 19.9991C18.4962 19.3561 18.8574 18.4841 18.8574 17.5747V13.7176M15.4288 21.0033C15.4288 21.5716 15.2031 22.1167 14.8012 22.5185C14.3994 22.9204 13.8543 23.1462 13.286 23.1462H10.7146C10.1462 23.1462 9.6012 22.9204 9.19934 22.5185C8.79747 22.1167 8.57171 21.5716 8.57171 21.0033C8.57171 20.435 8.79747 19.89 9.19934 19.4881C9.6012 19.0862 10.1462 18.8605 10.7146 18.8605H13.286C13.8543 18.8605 14.3994 19.0862 14.8012 19.4881C15.2031 19.89 15.4288 20.435 15.4288 21.0033ZM2.57171 9.43189H4.28599C4.51332 9.43189 4.73134 9.52219 4.89208 9.68294C5.05283 9.84368 5.14314 10.0617 5.14314 10.289V15.4319C5.14314 15.6592 5.05283 15.8772 4.89208 16.038C4.73134 16.1987 4.51332 16.289 4.28599 16.289H2.57171C2.11705 16.289 1.68102 16.1084 1.35952 15.7869C1.03803 15.4654 0.857422 15.0294 0.857422 14.5747V11.1462C0.857422 10.6915 1.03803 10.2555 1.35952 9.93399C1.68102 9.6125 2.11705 9.43189 2.57171 9.43189ZM21.4288 16.289H19.7146C19.4872 16.289 19.2692 16.1987 19.1085 16.038C18.9477 15.8772 18.8574 15.6592 18.8574 15.4319V10.289C18.8574 10.0617 18.9477 9.84368 19.1085 9.68294C19.2692 9.52219 19.4872 9.43189 19.7146 9.43189H21.4288C21.8835 9.43189 22.3195 9.6125 22.641 9.93399C22.9625 10.2555 23.1431 10.6915 23.1431 11.1462V14.5747C23.1431 15.0294 22.9625 15.4654 22.641 15.7869C22.3195 16.1084 21.8835 16.289 21.4288 16.289Z" stroke="#414141" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_4723_21057">
                                            <rect width="24" height="24" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>


                                <h3>Priority Support</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>Receive priority support across all projects, timelines, and collaborative requirements.</p>
                            </div>
                        </div>
                        <div className={styles.cell}>
                            <div className={styles.head}>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.75 18.75C10.9319 18.75 12.1022 18.5172 13.1942 18.0649C14.2861 17.6126 15.2782 16.9497 16.114 16.114C16.9497 15.2782 17.6126 14.2861 18.0649 13.1942C18.5172 12.1022 18.75 10.9319 18.75 9.75C18.75 8.5681 18.5172 7.39778 18.0649 6.30585C17.6126 5.21392 16.9497 4.22177 16.114 3.38604C15.2782 2.55031 14.2861 1.88738 13.1942 1.43508C12.1022 0.982792 10.9319 0.75 9.75 0.75M9.75 18.75C8.5681 18.75 7.39778 18.5172 6.30585 18.0649C5.21392 17.6126 4.22177 16.9497 3.38604 16.114C2.55031 15.2782 1.88738 14.2861 1.43508 13.1942C0.982792 12.1022 0.75 10.9319 0.75 9.75C0.75 8.5681 0.982792 7.39778 1.43508 6.30585C1.88738 5.21392 2.55031 4.22177 3.38604 3.38604C4.22177 2.55031 5.21392 1.88738 6.30585 1.43508C7.39778 0.982792 8.5681 0.75 9.75 0.75M9.75 18.75C12.511 18.75 13.691 13.587 13.691 9.75C13.691 5.913 12.511 0.75 9.75 0.75M9.75 18.75C6.989 18.75 5.809 13.587 5.809 9.75C5.809 5.913 6.989 0.75 9.75 0.75M1.25 6.75H18.25M1.25 12.75H18.25" stroke="#414141" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>


                                <h3>Curated Ecosystem</h3>
                            </div>
                            <div className={styles.body}>
                                <p className={styles.para}>Access a refined network spanning furniture, design studio, and properties- all under one trusted name.</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.foot}>
                        <div className={styles.footHead}>
                            <Image
                                src={world}
                                alt="whyAmIdoingIt"
                            />
                            <p>
                                For nearly five decades, Al Huzaifa has shaped exceptional living experiences through furniture, interior design, and curated spaces. The Signature Partners Card extends that legacy to a select network of professionals who share our passion for design, quality, and lasting relationships.
                            </p>
                        </div>
                        <div className={styles.footfoot}>
                            <div className={styles.toes}>
                                <h3>50+</h3>
                                <p>Years of excellence</p>
                            </div>
                            <div className={styles.toes}>
                                <h3>8–10%</h3>
                                <p>Partner commission</p>
                            </div>
                            <div className={styles.toes}>
                                <h3>03</h3>
                                <p>Worlds to explore</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}