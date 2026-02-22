sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"annotationsfiori/test/integration/pages/LibrosList",
	"annotationsfiori/test/integration/pages/LibrosObjectPage"
], function (JourneyRunner, LibrosList, LibrosObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('annotationsfiori') + '/test/flp.html#app-preview',
        pages: {
			onTheLibrosList: LibrosList,
			onTheLibrosObjectPage: LibrosObjectPage
        },
        async: true
    });

    return runner;
});

