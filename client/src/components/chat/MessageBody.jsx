function MessageBody({ children }) {
  return (
    <div
      style={{
        ...styleOptions,
      }}
    >
      {children}
    </div>
  );
}

export default MessageBody;

const styleOptions = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
};
