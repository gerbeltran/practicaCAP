sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"reservas/test/integration/pages/FilesList",
	"reservas/test/integration/pages/FilesObjectPage"
], function (JourneyRunner, FilesList, FilesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('reservas') + '/test/flpSandbox.html#reservas-tile',
        pages: {
			onTheFilesList: FilesList,
			onTheFilesObjectPage: FilesObjectPage
        },
        async: true
    });

    return runner;
});

