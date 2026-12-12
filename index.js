const air = {
	add() {
		console.log("added air to the program");
		console.log("you know, programs have to catch air too!")
    	
	},

    remove() {
	    console.log("removed air from the program");
		process.exit(1)
    },

    breathe() {
	        console.log("the program is breathing...");
    }
};

module.exports = air;
