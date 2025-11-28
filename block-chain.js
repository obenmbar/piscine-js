
const blockChain = (data, prev = { index: 0, hash: '0' }) => {
    const index = prev.index + 1
    const string_to_hach = index + prev.hash + JSON.stringify(data)
    const hash = hashCode(string_to_hach)
    const block = {
        index,
        hash: string_to_hach,
        data,
        prev,
        chain: (newdata) => {
            return blockChain(newdata, block)
        }
    }
    return block
}
