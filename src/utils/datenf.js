export function datenf(daten, textslicewert) {
    let meinAr = []

    daten?.map((item, index) => {
        const t = item.trans.g.split(" ")
        const z = t.map((item, i) => i < t.length - 1 && i % textslicewert === 0 ? item + "#" : item.trim())

        const h = z.join(" ")

        const js = { s: h, trans: item.trans, inf: "", alt: "" }
        meinAr.push(js)
    })
    return meinAr
}