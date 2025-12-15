async function getJSON(path, params) {
    const qs = new URLSearchParams(params).toString()
    const url = path + "?" + qs
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(response.statusText)
    }
    const body = await response.json()
    if (body.error) {
        throw new Error(body.error)
    }
    return body.data
}