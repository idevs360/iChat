import st from '../../styles/Header.module.css'
import back from '../../assets/img/back_icon.svg'
import user from '../../assets/img/user.svg'

function Header() {
  return (
    <div className={st.container}>
        <div className={st.left_wrapper}>
            <img src={back} className={st.back_icon}/>
            <div className={st.user_thumb}>
                A
            </div>
        </div>

        <div className={st.mid_wrapper}>
            <span className={st.user_name}>Chicka the Cat</span>
            <span className={st.timestamp}>last seen today at 3:12pm</span>
        </div>

        <div className={st.right_wrapper}>
            <img src={user} className={st.user_icon}/>
        </div>
    </div>
  )
}

export default Header