function hesapla(islem) {
     s1 = Number(document.getElementById("sy1").value);
     s2 = Number(document.getElementById("sy2").value);
     sonuc = 0;

    if (islem == '+') {
        sonuc = s1 + s2;
    } else if (islem == '-') {
        sonuc = s1 - s2;
    } else if (islem == '*') {
        sonuc = s1 * s2;
    } else if (islem == '/') {
        if(s2==0){
            alert("Hiçbir Sayı 0'a Bölünemez")
            sonuc="Hiçbir Sayı 0'a Bölünemez";
        }
        else{sonuc =s1 / s2;}
    }
    document.getElementById("aa").innerHTML = "Sonuç: " + sonuc;
}