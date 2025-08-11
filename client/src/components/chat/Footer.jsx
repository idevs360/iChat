import st from '../../styles/Footer.module.css'
import mic from '../../assets/img/mic.svg'

function Footer({onEnter, onChange, msg}) {
    return (
        <div className={st.container}>
            <input
                type="text"
                placeholder='type your message here..'
                className={st.input}
                onChange={onChange}
                onKeyDown={onEnter}
                name='msg'
                value={msg}
            />

            <img className={st.mic_icon} src={mic}/>
        </div>
    )
}

export default Footer