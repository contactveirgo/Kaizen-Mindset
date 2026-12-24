def o(id,s,x,y,w,h,inner,vb=None,st=''):
    return f'    <div class="obj" id="{id}" data-s="{s}" data-x="{x}" data-y="{y}" style="width:{w}px;height:{h}px;{st}"><svg viewBox="{vb or f"0 0 {w} {h}"}">{inner}</svg></div>\n'
def blob(s,bg,x=90,y=170,d=900):
    return f'    <div class="blob" data-s="{s}" data-x="{x}" data-y="{y}" style="width:{d}px;height:{d}px;background:{bg}"></div>\n'
def big(id,s,x,y,w,fs,t,c='#F6F1E7',st=''):
    return f'    <div class="big" id="{id}" data-s="{s}" data-x="{x}" data-y="{y}" style="width:{w}px;font-size:{fs}px;color:{c};{st}">{t}</div>\n'
def kanji(id,s,x,y,w,fs,t,c='#F6F1E7',st=''):
    return f'    <div class="kh" id="{id}" data-s="{s}" data-x="{x}" data-y="{y}" style="width:{w}px;font-size:{fs}px;color:{c};{st}">{t}</div>\n'
def bubble(id,s,x,y,w,h,t,fs=90,tail='bl',bg='#F6F1E7',c='#14161E'):
    tx={'bl':f'M{w*.18} {h-10} L{w*.08} {h+70} L{w*.36} {h-10}Z','br':f'M{w*.82} {h-10} L{w*.92} {h+70} L{w*.64} {h-10}Z','l':f'M10 {h*.35} L-70 {h*.62} L10 {h*.75}Z'}[tail]
    return o(id,s,x,y,w,h,f'<path d="{tx}" fill="{bg}"/><rect width="{w}" height="{h}" rx="36" fill="{bg}"/><text x="{w/2}" y="{h/2+fs*.38}" font-size="{fs}" text-anchor="middle" fill="{c}" font-family="Anton">{t}</text>')
