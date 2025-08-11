function Message({ ownMessage, message }) {
    return (
        <div style={{
            display: 'flex',
            height: 60,
            justifyContent: ownMessage ? 'flex-end' : 'flex-start',
        }}>
            <div style={{
                ...styleOptions,
                ...styleOptions,
                borderBottomLeftRadius: ownMessage ? 10 : 0,
                borderBottomRightRadius: ownMessage ? 0 : 10,
            }}>
                <span>{message}</span>
            </div>
        </div>
    )
}

export default Message

const styleOptions = {
    background: 'grey',
    height: '60%',
    width: '50%',
    padding: 5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
};
