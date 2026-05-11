class GameCharacter {
  nama;
  characterID;
  #level;
  #exp; // experience points (private)

  constructor(nama, id) {
    this.nama = nama;
    this.characterID = id;
    this.#level = 1;
    this.#exp = 0;
  }

  tambahExp(jumlah) {
    this.#exp += jumlah;
    console.log(`Karakter ${this.nama} mendapatkan ${jumlah} EXP!`);

    // Level up otomatis setiap 1000 EXP
    if (this.#exp >= this.#level * 1000) {
      this.#levelUp();
    }
  }

  #levelUp() {
    this.#level++;
    console.log(`🎉 ${this.nama} LEVEL UP! Sekarang level ${this.#level}`);
  }

  cekStatus() {
    console.log(`Status ${this.nama} (ID: ${this.characterID})`);
    console.log(`Level : ${this.#level}`);
    console.log(`EXP   : ${this.#exp}`);
  }
}

// Contoh penggunaan
const hero1 = new GameCharacter("Aragorn", "WARR001");
hero1.tambahExp(450);
hero1.tambahExp(650);
hero1.cekStatus();

console.log("-------------------");

const hero2 = new GameCharacter("Luna", "MAGE007");
hero2.tambahExp(1200);
hero2.tambahExp(800);
hero2.cekStatus();
