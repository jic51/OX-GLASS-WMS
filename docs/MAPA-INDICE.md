# Índice de funciones — generado, no se edita a mano

> `node tools/mapa.js` lo reescribe. `node tools/mapa.js --check` falla si
> no coincide con el código, y eso lo comprueba la suite.
>
> **La mitad que piensa está en [`MAPA-DE-LA-APP.md`](MAPA-DE-LA-APP.md)**:
> las cuentas, lo que tiene que cuadrar con qué, y qué se rompe si cambias
> cada cosa. Esto de aquí es sólo el callejero.

| | funciones |
|---|---|
| `Code_v3_fixed.gs` (servidor) | 371 |
| `Index_v3_fixed.html` (navegador) | 1023 |
| **total** | **1394** |

## Sin llamadas desde el código (145)

Ojo: aquí caen también las que se llaman desde un `onclick=` del HTML y
los puntos de entrada de Apps Script. No es una lista de código muerto;
es dónde mirar para encontrarlo.

`doGet` · `getLegacyMaterialId` · `getCurrentStockForItem` · `packMath_` · `checkDuplicateMovement_` · `onOpen` · `onSelectionChange` · `onEdit` · `checkDeploymentReady` · `diagnoseApp_` · `testGemini_` · `scanGmailForDeliveries` · `parseEmailTextAsIncoming_` · `_reportClientError` · `nz` · `_rowModeBarHtml` · `_mountRowMode` · `toggleColEdit` · `finishColEdit` · `resetColEdit` · `_syncCabecera` · `_sideToggle` · `_sideRestore` · `_hmAbrirTipos` · `_hmCampana` · `renderHome` · `_hmBuscar` · `openReportIssueModal` · `_onReportIssuePhotos` · `submitReportIssue` · `_llenarFiltroDeEstado` · `toggleStockDetail` · `exitSelectedStock` · `_toggleMovFiltros` · `_wireTarjetasMov` · `_wireTarjetasStock` · `toggleMovSelectAll` · `printSelectedLabels` · `editSelectedMovement` · `deleteSelectedMovements` · `renderProjectView` · `drawInventoryCharts` · `autoFillExitRows` · `_abrirCamposMas` · `autoExtractName` · `_busyText` · `_origProjDeducido` · `_sugArrancar` · `_checkStockSuggest` · `_applyStockSuggest` · `_fueraSobrante` · `_fueraOrigenAuto` · `_fueraAplicar` · `_applyExitMatSuggest` · `submitMultiExit` · `submitMultiEntry` · `switchSettingsTab` · `_tipEnter` · `_tipFollow` · `_personShow` · `_personFollow` · `submitAttachment` · `_initModalShield` · `closeIfOutside` · `closeMoveModalGuarded` · `triggerSimilarCheck` · `applySimilarHint` · `_maybeOfferCfgAdd` · `_deckEnter` · `_deckLeave` · `_deckTogglePin` · `toggleCfgBell` · `_avisarUbicacionAlParar` · `exportMovementsCSV` · `exportProjectCSV` · `toggleReservasTira` · `releaseEmptyReservationsConfirm` · `_toggleRdwActions` · `_rdwReassignFromDrawer` · `_vacInfo` · `_vacDestAllChanged` · `_vacAll` · `_vacSubmit` · `submitReassign` · `_rdwMoveFromDrawer` · `_moveTypeBarClick` · `openMediaPreview` · `_mediaPreviewOpenTab` · `_mediaPreviewDownload` · `closeMediaPreview` · `_triggerRackPhotoUpload` · `_handleRackPhotoFileChange` · `_quitarFotoDeEstante` · `_candPulsado` · `submitLockMaterial` · `toggleStockPanel` · `openMonitorModal` · `_monToggleCat` · `_monToggleItem` · `monitorSelectAll` · `saveMonitorSettings` · `renderIncoming` · `_incDupEditarLaQueExiste` · `_incDupCrearIgual` · `saveIncomingItem` · `_onIncFileChange` · `deleteIncomingItem` · `openEmailImport` · `_emailImportBack` · `runEmailImport` · `_emailSaveAll` · `_escAbrir` · `_escFoto` · `_labelsAll` · `_labelsPrint` · `_alsoArrivedSave` · `openWeekSchedule` · `_markArrivedFromPopup` · `closeMorningPopup` · `aiExtractFromModal` · `aiExtractFromIncoming` · `openUsersModal` · `toggleUsrSelectAll` · `openUserForm` · `editSelectedUser` · `toggleSelectedUsers` · `deleteSelectedUser` · `saveUser` · `_signOut` · `_vigilarVentanasQueSeAbren` · `_progHide` · `toggleDarkMode` · `_showSplashReload` · `_debounce` · `_filtrarAlEscribir` · `_safeOn` · `_quienSaltar` · `_quienGuardar` · `openLegal` · `togglePresence` · `_confirmOk` · `_confirmCancel` · `_promptOk` · `saveEditMov` · `_pulseSchedule`

## Servidor — `Code_v3_fixed.gs`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_clearRefreshPending_` | 5037 | 4 | — | `refreshDerivedSheetsSafely_` `refreshOrDefer_` |
| `_findMostRecentBackup_` | 8895 | 11 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `_findWebAppDeploymentId_` | 15245 | 10 | `_scriptApiRequest_` | `selfActivateWebApp_` |
| `_scriptApiRequest_` | 15258 | 19 | — | `_findWebAppDeploymentId_` `selfActivateWebApp_` |
| `_soltarCandadoPorReasignacion_` | 7092 | 16 | `auditLog_` | `reassignMaterial` |
| `acceptedDocFolderIds_` | 1856 | 9 | `acceptedDocFolderNames_` | `isFileWithinAppFolder_` |
| `acceptedDocFolderNames_` | 1828 | 15 | `docsFolderName_` | `acceptedDocFolderIds_` `isFileWithinAppFolder_` |
| `addIncoming` | 18885 | 69 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_eiSave` `processMovementInner_` `saveIncomingItem` |
| `addMovementsBatch_` | 5291 | 949 | `adjustDirection_` `anotarRotulo_` `applyMovementToSnapshot_` `auditLog_` `autorDeLaFila_` `buildStockSnapshot_` `canSeeCosts_` `checkDuplicateInValues_` `checkNotifications_` `cleanDisplay_` `cuentaComoAjuste_` `dedupeMovementIds_` `enforceMaterialLock_` `ensureArchiveWidth_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `locsParaPantalla_` `logError_` `mapaDeUbicaciones_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `parseArchiveRow` `refreshDerivedSheets_` `reservedQtyFromRacks_` `richTextForDocLinks_` `round2_` `round6_` `saveAvgCostUpdates_` `sendBatchNotifyEmail_` `shortStockTag_` `statusForMoveType_` `sugerirUbicacion_` `textSafeRow_` `ubicacionDeLlegada_` `uniqueMovId_` `uploadDocGroups_` `uploadFiles_` `writeMovIdColumn_` | `addMultiEntry` `addMultiExit` `commitImport` `moveLocationContents` `processMovementInner_` `reassignMaterial` |
| `addMultiEntry` | 6583 | 99 | `addMovementsBatch_` `requireAuth_` `sendPmGroupedEmails_` | `processMovementInner_` `submitMultiEntry` |
| `addMultiExit` | 7112 | 61 | `addMovementsBatch_` `requireAuth_` | `processMovementInner_` `submitMultiExit` |
| `addUser` | 16531 | 32 | `auditLog_` `basicNiega_` `ensureUsersSheet_` `invitarUsuario_` `requireAuth_` `textCell_` | `_guardarUsuario_` `adminAction_` `processMovementInner_` |
| `addUser_` | 11626 | 5 | `textCell_` | `adminAction_` |
| `adjustDirection_` | 16186 | 5 | — | `addMovementsBatch_` `modifyMovementLocked_` |
| `adminAction_` | 11574 | 11 | `addUser` `addUser_` `backfillMovementIds_` `movementIdStatus_` `removeUser` `removeUser_` `runReconciliation_` `updateMinStock_` `updateTruck_` | `processMovementInner_` |
| `adminNotifyEmail_` | 792 | 7 | `loadConfig` | `checkNotifications_` `invariantsNightlyTrigger` `modifyMovementLocked_` `notifyAdminOfError_` `requirePerm_` `runBackupNow_` |
| `adoptarUsuarioDeConfig_` | 3048 | 22 | `auditLog_` `ensureUsersSheet_` | `getUserRole` `revisarUsuarios_` |
| `alinearPapelera_` | 7632 | 31 | — | `ensureTrashSheet_` `findTrashedById_` `manageMaterialLocked_` |
| `anchosDelArchivo_` | 1140 | 13 | — | `aplicarFormatoEstandar_` |
| `anotarRotulo_` | 6449 | 6 | `normalizeString` | `addMovementsBatch_` `buildStockSnapshot_` `calculateStock` `refreshDerivedSheets_` |
| `aplicarAEstantes_` | 4237 | 26 | `cuentaComoAjuste_` `findFirstWarehouseLoc` | `applyMovementToSnapshot_` `calculateStock` `getCurrentStockForItem` `refreshDerivedSheets_` |
| `aplicarFormatoEstandar_` | 1174 | 89 | `anchosDelArchivo_` `gruposDeFormato_` `hojaVacia_` `notasPorHoja_` `protegerConAviso_` | `ensureCoreSheets_` `menuCheckInstallation` `menuPrepareMasterTemplate` |
| `applyDataQualityFix` | 20151 | 4 | `applyDataQualityFixLocked_` `requireAuth_` `withStockLock_` | `_dqApply` `processMovementInner_` |
| `applyDataQualityFixLocked_` | 20156 | 53 | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` | `applyDataQualityFix` |
| `applyMovementToSnapshot_` | 6480 | 6 | `aplicarAEstantes_` `totalEnEstantes_` | `addMovementsBatch_` `buildStockSnapshot_` |
| `applyReservationsAndFinalize_` | 4061 | 116 | `reservedQtyFromRacks_` `saldarEstantes_` `totalEnEstantes_` | `calculateStock` `getInitialData` `stockAfterParaIds_` |
| `archiveOldMovements` | 7775 | 457 | `auditLog_` `avisarFalloDeArchivo_` `contarConDatos_` `dedupeMovementIds_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `escribirHojaCompleta_` `loadConfig` `logError_` `newRequestId_` `padRow_` `writeMovIdColumn_` | `archiveOldMovementsTrigger` `menuArchivarAhora` `menuProbarArchivado` `updateConfig` |
| `archiveOldMovementsTrigger` | 8298 | 15 | `archiveOldMovements` `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` | `ensureArchiveTrigger_` `menuCheckInstallation` |
| `auditLog_` | 13437 | 5 | `textCell_` | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `addUser` `adoptarUsuarioDeConfig_` `archiveOldMovements` `archiveOldMovementsTrigger` `avisarFalloDeArchivo_` `backfillMovementIds_` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dqFillGapLocked_` `ensureCoreSheets_` `invitarUsuario_` `lockMaterial` `manageMaterialLocked_` `managePmDirectory` `menuNormalizeStatus` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `moveLocationContents` `moverReservasDeTraslados_` `reassignMaterial` `refreshDerivedSheets_` `registrarAccesoDenegado_` `removeUser` `reportIssue` `runBackupNow_` `runDataQualityScan` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `selfActivateWebApp_` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `autorDeLaFila_` | 629 | 3 | — | `addMovementsBatch_` |
| `avisarDeStockImposible_` | 13758 | 23 | `logError_` | `getInitialData` |
| `avisarFalloDeArchivo_` | 8275 | 22 | `auditLog_` `basicApagado_` `loadConfig` | `archiveOldMovements` |
| `avisoDeEnlaceEnTexto_` | 15114 | 5 | — | `mostrarEnlaceDeLaApp_` |
| `backfillMovementIds_` | 13360 | 75 | `auditLog_` `ensureArchiveWidth_` `textCell_` `uniqueMovId_` `withStockLock_` | `adminAction_` |
| `backupEnabled_` | 8605 | 9 | `dailyBackupTrigger` | `getBackupStatus` `setBackupEnabled` |
| `backupFolderName_` | 777 | 1 | `companySettings_` | `_findMostRecentBackup_` `getBackupStatus` `listBackups_` `menuRunBackupNow` `organizeDriveFolders_` `renamedAppFolders_` `runBackupNow_` |
| `basicApagado_` | 246 | 1 | — | `avisarFalloDeArchivo_` `checkNotifications_` `createStartHereSheet_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `getActiveLocksMap_` `getSetupState` `getUserRole` `installInvariantsTrigger` `invariantsNightlyTrigger` `invitarUsuario_` `leerFilasDelFichero_` `modifyMovementLocked_` `notifyAdminOfError_` `onEdit` `onOpen` `onSelectionChange` `requireAuth_` `requireOwnerContext_` `runCheckin_` `runDailyReport_` `saveBasicIdentity` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` `tirarALaPapeleraDeDrive_` |
| `basicIdentidad_` | 286 | 7 | — | `getInitialData` `getUserRole` |
| `basicNiega_` | 325 | 7 | — | `addUser` `deleteRackPhoto` `photosToDocPdf_` `removeUser` `runBackupOnDemand` `scanGmailForDeliveries` `setAiKey` `setBackupEnabled` `setRolePerms` `updateUser` `uploadRackPhoto` |
| `borrarFilasEnTanda_` | 12832 | 106 | `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `escribirHojaCompleta_` `textSafeRow_` | `deleteMovements` `undoImport` `undoMoveBatch` |
| `buildStockFromDerivedSheets_` | 4322 | 69 | `getMaterialId` | `getInitialData` `listMaterials` `runInvariants_` `stockAfterParaIds_` |
| `buildStockSnapshot_` | 6361 | 50 | `anotarRotulo_` `applyMovementToSnapshot_` `getMaterialId` `normalizeString` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | `addMovementsBatch_` `manageMaterialLocked_` `runInvariants_` `undoMoveBatch` |
| `bumpDataStamp_` | 5168 | 11 | — | `processMovement` |
| `cacheGet_` | 10270 | 10 | — | `getMaterialLocks` `getRackPhotos` |
| `calculateStock` | 3876 | 126 | `anotarRotulo_` `aplicarAEstantes_` `applyReservationsAndFinalize_` `cuentaComoAjuste_` `getMaterialId` `normalizeString` | `getInitialData` |
| `callerCanReadDriveFile_` | 11302 | 27 | — | `importDriveFileIntoFolder_` |
| `candadosDespues_` | 10630 | 3 | `getMaterialLocks` | `unlockMaterial` `unlockMaterials` |
| `canSeeCosts_` | 2734 | 6 | `rolePerms_` | `addMovementsBatch_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `setMaterialPrice` |
| `checkDeploymentReady` | 14960 | 8 | `requireOwnerContext_` | — |
| `checkDuplicateInValues_` | 6489 | 29 | `normalizeString` | `addMovementsBatch_` |
| `checkDuplicateMovement_` | 11197 | 50 | `normalizeString` | — |
| `checkNotifications_` | 14058 | 24 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `loadConfig` | `addMovementsBatch_` |
| `chooseImportSheet_` | 11978 | 14 | — | `leerFilasDelFichero_` |
| `classifyErrorSeverity_` | 13707 | 10 | — | `processMovement` |
| `cleanDisplay_` | 3245 | 3 | — | `addIncoming` `addMovementsBatch_` `commitImport` `modifyMovementLocked_` `reassignMaterial` `setMaterialPrice` `updateConfig` `updateIncoming` |
| `clearErrorLog` | 13911 | 32 | `auditLog_` `ensureErrorLogSheet_` `requireAuth_` | `_clearErrorLog` `processMovementInner_` |
| `columnPrefs_` | 17037 | 10 | — | `getInitialData` |
| `commitImport` | 12483 | 171 | `addMovementsBatch_` `auditLog_` `cleanDisplay_` `leerFilasDelFichero_` `loadConfig` `logError_` `newRequestId_` `requireAuth_` `resumenDeImportacion_` `writeConfigColumn_` `writeConfigColumns_` | `_commitImport` `processMovementInner_` |
| `companySettings_` | 667 | 14 | — | `backupFolderName_` `checkNotifications_` `doGet` `docsFolderName_` `feedbackFolderName_` `getSetupState` `invitarUsuario_` `masterFolderName_` `modifyMovementLocked_` `notifyAdminOfError_` `onOpen` `onSelectionChange` `publicCompany_` `reportIssue` `runCheckin_` `runDailyReport_` `saveCompanyProfile` `saveSetupWizard` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` |
| `contarConDatos_` | 8240 | 8 | — | `archiveOldMovements` |
| `createLegalSheets_` | 14652 | 32 | — | `createStartHereSheet_` |
| `createStartHereSheet_` | 14708 | 155 | `basicApagado_` `createLegalSheets_` `sheetLink_` | `explainDialogPermission_` `menuPrepareMasterTemplate` `onOpen` |
| `cuentaComoAjuste_` | 16219 | 3 | — | `addMovementsBatch_` `aplicarAEstantes_` `calculateStock` `modifyMovementLocked_` `ubicacionDeLlegada_` |
| `dailyBackupTrigger` | 8345 | 5 | `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `backupEnabled_` `ensureBackupTrigger_` `menuCheckInstallation` `setBackupEnabled` |
| `dailyCheckinTrigger` | 8990 | 21 | `requireOwnerContext_` `runCheckin_` | `ensureCheckinTrigger_` `menuCheckInstallation` |
| `dailyReportHtml_` | 9438 | 69 | `escHtml_` | `runDailyReport_` |
| `dailyReportMovements_` | 9301 | 36 | `parseArchiveRow` | `runDailyReport_` |
| `dailyReportRecipients_` | 9152 | 11 | `dailyReportSettings_` | `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportSettings_` | 9137 | 13 | — | `dailyReportRecipients_` `ensureDailyReportTrigger_` `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportTrigger` | 9281 | 13 | `requireOwnerContext_` `runDailyReport_` `setVerifiedAuth_` | `ensureDailyReportTrigger_` |
| `dataStamp_` | 5180 | 5 | — | `getInitialData` `pulse` |
| `dedupeMovementIds_` | 13287 | 23 | `uniqueMovId_` | `addMovementsBatch_` `archiveOldMovements` |
| `deleteIncoming` | 19018 | 20 | `getUserRole` `requireQuota_` `withStockLock_` | `_doDeleteIncomingItem` `processMovementInner_` |
| `deleteMaterialPack` | 7513 | 26 | `auditLog_` `requireAuth_` `requirePerm_` | `_packsPanelDelete` `processMovementInner_` |
| `deleteMovements` | 13102 | 37 | `auditLog_` `borrarFilasEnTanda_` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_tandaPaso` `processMovementInner_` |
| `deleteRackPhoto` | 11117 | 26 | `auditLog_` `basicNiega_` `docLinkFileId_` `requireAuth_` `tirarALaPapeleraDeDrive_` | `_quitarFotoDeEstante` `processMovementInner_` |
| `deleteUserRow` | 16798 | 33 | `auditLog_` `limpiarUsuarioDeConfig_` `requireAuth_` | `deleteUserPermanently` `processMovementInner_` |
| `describeMatIdFixes_` | 13481 | 14 | — | `refreshDerivedSheets_` |
| `detectFolderPrefixes_` | 15477 | 12 | — | `menuCheckInstallation` |
| `diaDelInforme_` | 9260 | 5 | — | `runDailyReport_` |
| `diagnoseApp_` | 20787 | 35 | `getInitialData` `getUserRole` `loadConfig` `requireOwnerContext_` `setVerifiedAuth_` | — |
| `dismissSystemCard` | 13531 | 13 | `requireAuth_` `sysDismissKey_` | `_dismissSysCard` `processMovementInner_` |
| `distanciaEdicion_` | 5268 | 22 | — | `sugerirUbicacion_` |
| `docIdSigueEnUso_` | 10822 | 25 | `docLinkFileId_` | `trashDroppedDocs_` |
| `docLinkFileId_` | 10805 | 10 | — | `deleteRackPhoto` `docIdSigueEnUso_` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `docsFolderName_` | 776 | 1 | `companySettings_` | `acceptedDocFolderNames_` `menuRevokePublicSharing` `organizeDriveFolders_` `renamedAppFolders_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `doGet` | 1627 | 53 | `companySettings_` `handleOAuthCallback_` | — |
| `dqDigitsOf_` | 20110 | 3 | — | `runDataQualityScan` |
| `dqEditDistance_` | 20124 | 20 | — | `runDataQualityScan` |
| `dqFillGapLocked_` | 20218 | 62 | `auditLog_` `dqReadRows_` `normalizeString` `refreshOrDefer_` `rewriteArchiveColumn_` | `applyDataQualityFixLocked_` |
| `dqId_` | 19568 | 3 | — | `runDataQualityScan` |
| `dqReadRows_` | 19553 | 12 | — | `dqFillGapLocked_` `runDataQualityScan` |
| `driveThumbnailAtSize_` | 1764 | 17 | — | `getPrivateFileThumbnail` |
| `emailFromIdToken_` | 2318 | 8 | — | `handleOAuthCallback_` |
| `enforceMaterialLock_` | 10538 | 28 | — | `addMovementsBatch_` |
| `ensureArchiveHistorySheet_` | 7738 | 12 | `readWidth_` | `archiveOldMovements` `borrarFilasEnTanda_` `ensureCoreSheets_` `loadOlderHistory` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `refreshDerivedSheets_` `updateConfig` |
| `ensureArchiveTrigger_` | 8316 | 9 | `archiveOldMovementsTrigger` `basicApagado_` | `menuCheckInstallation` `updateConfig` |
| `ensureArchiveWidth_` | 644 | 5 | — | `addMovementsBatch_` `archiveOldMovements` `backfillMovementIds_` `borrarFilasEnTanda_` `ensureTrashSheet_` `manageMaterialLocked_` `writeMovIdColumn_` |
| `ensureBackupTrigger_` | 8940 | 9 | `basicApagado_` `dailyBackupTrigger` | `menuCheckInstallation` `menuRunBackupNow` `saveSetupWizard` `setBackupEnabled` |
| `ensureCheckinTrigger_` | 8978 | 11 | `basicApagado_` `dailyCheckinTrigger` | `menuCheckInstallation` `saveSetupWizard` |
| `ensureCoreSheets_` | 900 | 124 | `aplicarFormatoEstandar_` `auditLog_` `ensureArchiveHistorySheet_` `ensureErrorLogSheet_` `ensureIncomingSheet_` `ensureMaterialLocksSheet_` `ensurePmDirectorySheet_` `ensureRackPhotosSheet_` `ensureUsersSheet_` `ensureWasteSheet_` `fillMissingHeaders_` `renombrarCabeceras_` | `getInitialData` `menuCheckInstallation` `saveSetupWizard` |
| `ensureDailyReportTrigger_` | 9172 | 69 | `dailyReportSettings_` `dailyReportTrigger` | `menuCheckInstallation` `saveDailyReportSettings` |
| `ensureErrorLogSheet_` | 13630 | 10 | — | `clearErrorLog` `ensureCoreSheets_` `getErrorLog` `logError_` |
| `ensureIncomingSheet_` | 18711 | 18 | — | `addIncoming` `ensureCoreSheets_` `updateIncoming` |
| `ensureMaterialLocksSheet_` | 10253 | 10 | — | `ensureCoreSheets_` `lockMaterial` `moverReservasDeTraslados_` |
| `ensurePacksSheet_` | 7405 | 10 | — | `saveMaterialPack` |
| `ensurePmDirectorySheet_` | 10132 | 10 | — | `ensureCoreSheets_` `getPmDirectory` `managePmDirectory` |
| `ensureRackPhotosSheet_` | 11011 | 10 | — | `ensureCoreSheets_` `uploadRackPhoto` |
| `ensureTrashSheet_` | 7664 | 23 | `alinearPapelera_` `ensureArchiveWidth_` `padRow_` `readWidth_` | `borrarFilasEnTanda_` `manageMaterialLocked_` |
| `ensureUnderMaster_` | 719 | 11 | `getMasterFolder_` | `getOrCreateFolder_` |
| `ensureUsersSheet_` | 16443 | 11 | — | `addUser` `adoptarUsuarioDeConfig_` `ensureCoreSheets_` `revisarUsuarios_` `saveSetupWizard` |
| `ensureWasteSheet_` | 7373 | 10 | — | `ensureCoreSheets_` `refreshDerivedSheets_` |
| `erroresDeFilaImport_` | 12063 | 14 | — | `leerFilasDelFichero_` |
| `escapeHtmlSrv_` | 2332 | 5 | — | `handleOAuthCallback_` |
| `escHtml_` | 13867 | 4 | — | `dailyReportHtml_` `invitarUsuario_` `notifyAdminOfError_` `pintarEnlaceEnVentana_` `runCheckin_` |
| `escribirHojaCompleta_` | 8259 | 10 | `textSafeRow_` | `archiveOldMovements` `borrarFilasEnTanda_` |
| `esDeLaImportacion_` | 12973 | 7 | — | `undoImport` |
| `excelToSheets_` | 11908 | 65 | — | `leerFilasDelFichero_` |
| `explainDialogPermission_` | 14920 | 27 | `createStartHereSheet_` | `showSetupWizardDialog` |
| `extractDocumentInfo` | 21141 | 80 | `geminiErrorText_` `geminiFetch_` `getUserRole` | `aiExtractFromIncoming` `aiExtractFromModal` |
| `fechaUS_` | 9269 | 4 | — | `runDailyReport_` |
| `feedbackFolderName_` | 778 | 1 | `companySettings_` | `organizeDriveFolders_` `renamedAppFolders_` `reportIssue` |
| `fillMissingHeaders_` | 1278 | 21 | — | `ensureCoreSheets_` |
| `findFirstWarehouseLoc` | 4178 | 9 | — | `aplicarAEstantes_` |
| `findMovementById_` | 7691 | 25 | `padRow_` `readWidth_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `findTrashedById_` | 7719 | 18 | `alinearPapelera_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `folderPrefixFor_` | 781 | 7 | — | `saveSetupWizard` |
| `forgetRackPhotos_` | 17296 | 22 | `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `saveLocationLayout` |
| `geminiErrorText_` | 2008 | 52 | — | `extractDocumentInfo` `parseIncomingEmail` `setAiKey` |
| `geminiFetch_` | 2204 | 18 | `geminiModels_` `geminiUrl_` | `extractDocumentInfo` `parseEmailsBatch_` `parseIncomingEmail` `setAiKey` |
| `geminiModel_` | 1969 | 4 | — | `geminiModels_` `getAiStatus` `testGemini_` |
| `geminiModels_` | 1977 | 14 | `geminiModel_` | `geminiFetch_` `parseEmailTextAsIncoming_` |
| `geminiUrl_` | 1992 | 3 | — | `geminiFetch_` `testGemini_` |
| `getActiveLocksMap_` | 10316 | 43 | `basicApagado_` `normalizeString` | `addMovementsBatch_` `getCurrentStockForItem` `getInitialData` `reassignMaterial` `stockAfterParaIds_` `undoMoveBatch` |
| `getAiStatus` | 2072 | 9 | `geminiModel_` `requireAuth_` | `_loadAiStatus` `processMovementInner_` |
| `getBackupStatus` | 8783 | 81 | `_findMostRecentBackup_` `backupEnabled_` `backupFolderName_` `listBackups_` `requireAuth_` | `_loadBackupStatus` `processMovementInner_` |
| `getCurrentStockForItem` | 7320 | 52 | `aplicarAEstantes_` `getActiveLocksMap_` `getMaterialId` `movementValues_` `normalizeString` `reservedQtyFromRacks_` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | — |
| `getDailyReportSettings` | 9509 | 6 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` | `_loadDailyReport` `processMovementInner_` `saveDailyReportSettings` |
| `getErrorLog` | 13944 | 21 | `ensureErrorLogSheet_` `pruneErrorLog_` `requireAuth_` | `_loadSettings` `_refrescarErrorLog` `processMovementInner_` |
| `getIncoming` | 18760 | 67 | `getUserRole` `incomingCellDate_` `incomingDateMode_` `requireQuota_` `safeStr_` | `getInitialData` |
| `getInitialData` | 3382 | 425 | `applyReservationsAndFinalize_` `avisarDeStockImposible_` `basicIdentidad_` `buildStockFromDerivedSheets_` `calculateStock` `canSeeCosts_` `columnPrefs_` `dataStamp_` `ensureCoreSheets_` `getActiveLocksMap_` `getIncoming` `getMaterialLocks` `getMonitoredMaterials` `getRackPhotos` `getSystemActivity_` `getUserRole` `getUsers` `heartbeat` `loadConfig` `logError_` `newRequestId_` `oauthCfg_` `parseArchiveRow` `parsedHistoryMovements_` `publicCompany_` `readPacks_` `redirectUri_` `refreshDerivedSheetsSafely_` `refreshPending_` `requireQuota_` `rolePerms_` `setVerifiedAuth_` `totalesDelTablero_` `userDirectory_` `warehouseRoleLabel_` | `diagnoseApp_` `loadDataFromGoogle` |
| `getLegacyMaterialId` | 3377 | 3 | `normalizeString` | — |
| `getMasterFolder_` | 708 | 8 | `masterFolderName_` | `ensureUnderMaster_` `organizeDriveFolders_` |
| `getMaterialId` | 3373 | 3 | `normalizeString` | `addMovementsBatch_` `buildStockFromDerivedSheets_` `buildStockSnapshot_` `calculateStock` `getCurrentStockForItem` `getOutstandingBySite` `loadConfig` `lockMaterial` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `runDataQualityScan` `saveAvgCostUpdates_` `setMaterialPrice` `undoMoveBatch` |
| `getMaterialLocks` | 10281 | 4 | `cacheGet_` `getMaterialLocksUncached_` `requireAuth_` | `candadosDespues_` `getInitialData` |
| `getMaterialLocksUncached_` | 10286 | 27 | `normalizeString` | `getMaterialLocks` |
| `getMaterialPacks` | 7466 | 4 | `readPacks_` `requireAuth_` | `processMovementInner_` |
| `getMonitoredMaterials` | 21121 | 12 | `getUserRole` `requireQuota_` | `getInitialData` |
| `getOrCreateFolder_` | 11534 | 38 | `ensureUnderMaster_` | `_findMostRecentBackup_` `listBackups_` `reportIssue` `runBackupNow_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `getOutstandingBySite` | 7244 | 75 | `getMaterialId` `getUserRole` `movementValues_` `normalizeString` `requireAuth_` `requireQuota_` `setVerifiedAuth_` `tipoDeMovimiento_` | `_fueraPedir` |
| `getPmDirectory` | 10143 | 13 | `ensurePmDirectorySheet_` `requireAuth_` | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` `processMovementInner_` `sendPmGroupedEmails_` |
| `getPrivateFileData` | 1702 | 17 | `resolveOwnFile_` | `_privPump` |
| `getPrivateFileThumbnail` | 1744 | 14 | `driveThumbnailAtSize_` `resolveOwnFile_` | `_privPump` |
| `getRackPhotos` | 11023 | 4 | `cacheGet_` `getRackPhotosUncached_` `requireAuth_` | `getInitialData` |
| `getRackPhotosUncached_` | 11028 | 20 | — | `getRackPhotos` |
| `getSettings` | 16836 | 29 | `loadConfig` `publicCompany_` `requireAuth_` | `_loadSettings` `processMovementInner_` |
| `getSetupState` | 843 | 29 | `basicApagado_` `companySettings_` `requireQuota_` | `_offerSetupIfUnconfigured` `loadDataFromGoogle` |
| `getSpaceUsage` | 8663 | 32 | `requireAuth_` `spaceEstimate_` | `_loadSpaceUsage` `processMovementInner_` |
| `getSystemActivity_` | 13556 | 69 | `sysDismissedSet_` | `getInitialData` |
| `getUserRole` | 2852 | 132 | `adoptarUsuarioDeConfig_` `basicApagado_` `basicIdentidad_` `verifySessionToken_` | `addIncoming` `deleteIncoming` `diagnoseApp_` `extractDocumentInfo` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `heartbeat` `processMovement` `pulse` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `updateIncoming` |
| `getUsers` | 16506 | 24 | `requireAuth_` | `_loadUsersTable` `getInitialData` `processMovementInner_` |
| `gruposDeFormato_` | 1083 | 22 | — | `aplicarFormatoEstandar_` |
| `handleOAuthCallback_` | 2338 | 36 | `emailFromIdToken_` `escapeHtmlSrv_` `oauthCfg_` `redirectUri_` | `doGet` |
| `hash32_` | 12420 | 7 | — | `resumenDeImportacion_` |
| `heartbeat` | 16348 | 34 | `getUserRole` `throttle_` | `_pulseOnce` `getInitialData` `pulse` `toggleAccountMenu` |
| `historyValues_` | 6303 | 7 | — | `movementValues_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `hojaVacia_` | 1156 | 3 | — | `aplicarFormatoEstandar_` |
| `idDeDespliegue_` | 2290 | 4 | — | `menuCheckInstallation` `selfActivateWebApp_` |
| `importacionConHuella_` | 12747 | 15 | `importacionesRecientes_` | `parseImportFile` |
| `importacionesRecientes_` | 12704 | 36 | — | `importacionConHuella_` `listImports` |
| `importDriveFileIntoFolder_` | 11260 | 34 | `callerCanReadDriveFile_` `logError_` `newRequestId_` `requireAuth_` | `uploadDocGroups_` |
| `incomingCellDate_` | 18830 | 4 | — | `getIncoming` |
| `incomingDateCell_` | 18837 | 3 | — | `addIncoming` `updateIncoming` |
| `incomingDateMode_` | 18706 | 4 | — | `addIncoming` `getIncoming` `parseIncomingEmail` `updateIncoming` |
| `incomingStatus_` | 18848 | 7 | — | `addIncoming` `updateIncoming` |
| `informeDeArchivado_` | 15544 | 80 | — | `menuArchivarAhora` `menuProbarArchivado` |
| `installInvariantsTrigger` | 19473 | 26 | `basicApagado_` `invariantsNightlyTrigger` `requireAuth_` | `_turnOnInvariants` `processMovementInner_` |
| `invariantsLog_` | 19456 | 16 | `textCell_` | `invariantsNightlyTrigger` |
| `invariantsNightlyTrigger` | 19391 | 62 | `adminNotifyEmail_` `basicApagado_` `invariantsLog_` `requireOwnerContext_` `runInvariants_` | `installInvariantsTrigger` |
| `invitarUsuario_` | 16582 | 57 | `auditLog_` `basicApagado_` `companySettings_` `escHtml_` `logError_` `savedWebAppUrl_` | `addUser` |
| `isFileWithinAppFolder_` | 1876 | 14 | `acceptedDocFolderIds_` `acceptedDocFolderNames_` | `resolveOwnFile_` `tirarALaPapeleraDeDrive_` |
| `isGmailScanEnabled` | 2230 | 4 | — | `scanGmailForDeliveries` |
| `leerFilasDelFichero_` | 12084 | 202 | `basicApagado_` `chooseImportSheet_` `erroresDeFilaImport_` `excelToSheets_` `numeroDeFichero_` | `commitImport` `parseImportFile` |
| `limpiarUsuarioDeConfig_` | 11667 | 15 | — | `deleteUserRow` `removeUser_` |
| `listBackups_` | 8880 | 14 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `listImports` | 12763 | 4 | `importacionesRecientes_` `requireAuth_` | `_loadImportHistory` `processMovementInner_` |
| `listMaterials` | 17793 | 59 | `buildStockFromDerivedSheets_` `movementValues_` `requireAuth_` | `_loadMatList` `_loadSettings` `processMovementInner_` |
| `loadConfig` | 3072 | 83 | `getMaterialId` `requireAuth_` | `addMovementsBatch_` `adminNotifyEmail_` `archiveOldMovements` `avisarFalloDeArchivo_` `checkNotifications_` `commitImport` `diagnoseApp_` `getInitialData` `getSettings` `loQueCrearia_` `modifyMovementLocked_` `parseIncomingEmail` `reassignMaterial` `reportIssue` `runBackupNow_` `runCheckin_` `runDataQualityScan` `setMaterialPrice` |
| `loadOlderHistory` | 9584 | 39 | `canSeeCosts_` `ensureArchiveHistorySheet_` `parseArchiveRow` `requireAuth_` | `_loadOlderHistoryClicked` `_spotMovementRows` `processMovementInner_` |
| `locationBlockReason_` | 17285 | 8 | — | `saveLocationLayout` |
| `locationUsage_` | 17244 | 37 | — | `saveLocationLayout` |
| `lockMaterial` | 10569 | 43 | `auditLog_` `ensureMaterialLocksSheet_` `getMaterialId` `normalizeString` `requireAuth_` `textCell_` | `_rehacerReserva` `processMovementInner_` `submitLockMaterial` |
| `locsParaPantalla_` | 6459 | 10 | — | `addMovementsBatch_` |
| `logClientError` | 13969 | 8 | `logError_` `newRequestId_` `requireAuth_` | `_reportClientError` `processMovementInner_` |
| `logError_` | 13782 | 20 | `ensureErrorLogSheet_` `notifyAdminOfError_` `sanitizeErrorContext_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` `avisarDeStockImposible_` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `invitarUsuario_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `loQueCrearia_` | 12432 | 29 | `loadConfig` `normalizeString` | `parseImportFile` |
| `makeSessionToken_` | 2296 | 6 | `serverSecret_` | `pollLogin` |
| `manageMaterial` | 18077 | 12 | `manageMaterialLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_loadMoves` `_loadTrash` `_matCall` `_restoreMovement` `manageMaterialLocked_` `processMovementInner_` |
| `manageMaterialLocked_` | 18090 | 593 | `alinearPapelera_` `auditLog_` `buildStockSnapshot_` `canSeeCosts_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `findMovementById_` `findTrashedById_` `getMaterialId` `manageMaterial` `moverDependencias_` `normalizeString` `padRow_` `parseArchiveRow` `refreshOrDefer_` `requireAuth_` `rewriteArchiveColumn_` `stockAfterParaIds_` `textSafeRow_` | `applyDataQualityFixLocked_` `manageMaterial` |
| `managePmDirectory` | 10158 | 47 | `auditLog_` `ensurePmDirectorySheet_` `requireAuth_` `textCell_` | `_pmDirAdd` `_pmDirDelete` `processMovementInner_` |
| `mapaDeUbicaciones_` | 5229 | 9 | `normalizeString` | `addMovementsBatch_` |
| `masterFolderName_` | 706 | 1 | `companySettings_` | `getMasterFolder_` `renamedAppFolders_` |
| `menuActivateWebApp` | 15128 | 14 | `mostrarEnlaceDeLaApp_` `requireOwnerContext_` `selfActivateWebApp_` `setVerifiedAuth_` | `onOpen` |
| `menuArchivarAhora` | 15643 | 67 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuCheckInstallation` | 15711 | 296 | `aplicarFormatoEstandar_` `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportRecipients_` `dailyReportSettings_` `detectFolderPrefixes_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureDailyReportTrigger_` `idDeDespliegue_` `renamedAppFolders_` `revisarConfigFila2_` `revisarUsuarios_` `serverSecret_` | `onOpen` |
| `menuNormalizeStatus` | 16233 | 53 | `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` `statusForMoveType_` `textCell_` | `onOpen` |
| `menuOpenApp` | 16315 | 29 | `mostrarEnlaceDeLaApp_` | `onOpen` |
| `menuOrganizeDrive` | 765 | 10 | `organizeDriveFolders_` | `onOpen` |
| `menuPrepareMasterTemplate` | 16008 | 89 | `aplicarFormatoEstandar_` `createStartHereSheet_` `requireOwnerContext_` | `onOpen` |
| `menuProbarArchivado` | 15505 | 25 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuReconcile` | 16287 | 9 | `requireOwnerContext_` `runReconciliation_` `setVerifiedAuth_` | `onOpen` |
| `menuRevokePublicSharing` | 15303 | 57 | `docsFolderName_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuRunBackupNow` | 15278 | 13 | `backupFolderName_` `ensureBackupTrigger_` `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `onOpen` |
| `menuVerifyMasterTemplate` | 16101 | 45 | `requireOwnerContext_` | `onOpen` |
| `mergeConfigValues` | 17341 | 36 | `mergeConfigValuesLocked_` `requireAuth_` `withStockLock_` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` `processMovementInner_` |
| `mergeConfigValuesLocked_` | 17378 | 61 | `auditLog_` `ensureArchiveHistorySheet_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumn_` | `applyDataQualityFixLocked_` `mergeConfigValues` |
| `mergeLocations` | 16887 | 9 | `mergeLocationsLocked_` `requireAuth_` `withStockLock_` | `_locBarra` `processMovementInner_` |
| `mergeLocationsLocked_` | 16925 | 100 | `auditLog_` `ensureArchiveHistorySheet_` `reapuntarColumna_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumns_` | `applyDataQualityFixLocked_` `mergeLocations` |
| `modifyMovement` | 20454 | 9 | `modifyMovementLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_propagarALaEntrada` `modifyMovementLocked_` `processMovementInner_` `saveEditMov` |
| `modifyMovementLocked_` | 20464 | 320 | `adjustDirection_` `adminNotifyEmail_` `auditLog_` `basicApagado_` `canSeeCosts_` `cleanDisplay_` `companySettings_` `cuentaComoAjuste_` `findMovementById_` `findTrashedById_` `getMaterialId` `loadConfig` `modifyMovement` `normalizeString` `padRow_` `parseArchiveRow` `readWidth_` `refreshOrDefer_` `stockAfterParaIds_` `textSafeRow_` | `modifyMovement` |
| `mostrarEnlaceDeLaApp_` | 15120 | 7 | `avisoDeEnlaceEnTexto_` `pintarEnlaceEnVentana_` | `menuActivateWebApp` `menuOpenApp` |
| `moveLocationContents` | 6786 | 110 | `addMovementsBatch_` `auditLog_` `normalizeString` `requireAuth_` | `_vacSubmit` `processMovementInner_` |
| `movementIdStatus_` | 11589 | 22 | — | `adminAction_` |
| `movementValues_` | 6320 | 8 | `historyValues_` | `addMovementsBatch_` `getCurrentStockForItem` `getOutstandingBySite` `listMaterials` `runInvariants_` `undoMoveBatch` |
| `moverDependencias_` | 17951 | 125 | `getMaterialId` `normalizeString` `textSafeRow_` | `manageMaterialLocked_` |
| `moverReservasDeTraslados_` | 10418 | 119 | `auditLog_` `ensureMaterialLocksSheet_` `normalizeString` `textCell_` | `addMovementsBatch_` `undoMoveBatch` |
| `movimientosEditados_` | 13000 | 21 | — | `undoImport` |
| `newMovId_` | 589 | 5 | — | `uniqueMovId_` |
| `newRequestId_` | 13730 | 3 | — | `addMovementsBatch_` `archiveOldMovements` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `normalizeString` | 3223 | 16 | — | `addMovementsBatch_` `anotarRotulo_` `buildStockSnapshot_` `calculateStock` `checkDuplicateInValues_` `checkDuplicateMovement_` `dqFillGapLocked_` `getActiveLocksMap_` `getCurrentStockForItem` `getLegacyMaterialId` `getMaterialId` `getMaterialLocksUncached_` `getOutstandingBySite` `loQueCrearia_` `lockMaterial` `manageMaterialLocked_` `mapaDeUbicaciones_` `modifyMovementLocked_` `moveLocationContents` `moverDependencias_` `moverReservasDeTraslados_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `reservedQtyFromRacks_` `resumenDeImportacion_` `runDataQualityScan` `squashKey_` `sugerirUbicacion_` `undoMoveBatch` |
| `notasPorHoja_` | 1127 | 9 | — | `aplicarFormatoEstandar_` |
| `notifyAdminOfError_` | 13819 | 47 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `escHtml_` | `logError_` |
| `numeroDeFichero_` | 12021 | 12 | — | `leerFilasDelFichero_` |
| `oauthCfg_` | 1920 | 4 | — | `getInitialData` `handleOAuthCallback_` |
| `onEdit` | 14228 | 70 | `basicApagado_` | — |
| `onOpen` | 14092 | 82 | `basicApagado_` `companySettings_` `createStartHereSheet_` `menuActivateWebApp` `menuArchivarAhora` `menuCheckInstallation` `menuNormalizeStatus` `menuOpenApp` `menuOrganizeDrive` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `showSetupWizardDialog` | — |
| `onSelectionChange` | 14187 | 23 | `basicApagado_` `companySettings_` | — |
| `organizeDriveFolders_` | 733 | 31 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `getMasterFolder_` | `menuOrganizeDrive` `saveSetupWizard` |
| `packKey_` | 7432 | 3 | — | `readPacks_` |
| `packMath_` | 7543 | 15 | `roundQty_` | — |
| `padRow_` | 633 | 5 | — | `archiveOldMovements` `ensureTrashSheet_` `findMovementById_` `manageMaterialLocked_` `modifyMovementLocked_` |
| `parseArchiveRow` | 3808 | 57 | `tipoDeMovimiento_` | `addMovementsBatch_` `dailyReportMovements_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `parsedHistoryMovements_` | 6340 | 13 | `historyValues_` `parseArchiveRow` | `getInitialData` |
| `parseEmailsBatch_` | 20918 | 90 | `geminiFetch_` | `scanGmailForDeliveries` |
| `parseEmailTextAsIncoming_` | 21012 | 104 | `geminiModels_` | — |
| `parseImportFile` | 12287 | 71 | `importacionConHuella_` `leerFilasDelFichero_` `loQueCrearia_` `requireAuth_` `resumenDeImportacion_` | `_parseImportSheet` `processMovementInner_` |
| `parseIncomingEmail` | 20294 | 140 | `geminiErrorText_` `geminiFetch_` `incomingDateMode_` `loadConfig` `requireAuth_` `requireQuota_` | `processMovementInner_` `runEmailImport` |
| `photosToDocPdf_` | 11406 | 111 | `basicNiega_` | `uploadDocGroups_` |
| `pintarEnlaceEnVentana_` | 15063 | 48 | `escHtml_` | `mostrarEnlaceDeLaApp_` |
| `pollLogin` | 2474 | 11 | `makeSessionToken_` `requireQuota_` | `_startGoogleLogin` |
| `processMovement` | 4393 | 34 | `bumpDataStamp_` `classifyErrorSeverity_` `getUserRole` `logError_` `newRequestId_` `processMovementInner_` `requireQuota_` `setVerifiedAuth_` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_eiSave` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_renderPmDirectoryTab` `_reportClientError` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `processMovementInner_` | 4428 | 268 | `addIncoming` `addMovementsBatch_` `addMultiEntry` `addMultiExit` `addUser` `adminAction_` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteIncoming` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialId` `getMaterialPacks` `getPmDirectory` `getSettings` `getSpaceUsage` `getUsers` `installInvariantsTrigger` `listImports` `listMaterials` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `normalizeString` `parseImportFile` `parseIncomingEmail` `reassignMaterial` `refreshDerivedSheetsSafely_` `removeUser` `requireAuth_` `runBackupOnDemand` `runDataQualityScan` `runInvariants` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateDocument_` `updateIncoming` `updateMinStockBulk` `updateUser` `uploadRackPhoto` | `processMovement` |
| `protegerConAviso_` | 1165 | 8 | — | `aplicarFormatoEstandar_` |
| `pruneErrorLog_` | 13884 | 20 | — | `getErrorLog` |
| `pruneOldBackups_` | 8580 | 9 | — | `runBackupNow_` |
| `publicCompany_` | 685 | 4 | `companySettings_` | `getInitialData` `getSettings` `saveCompanyProfile` |
| `pulse` | 16406 | 24 | `dataStamp_` `getUserRole` `heartbeat` | `_pulseOnce` `_pulseSchedule` |
| `readPacks_` | 7436 | 29 | `packKey_` `roundQty_` | `getInitialData` `getMaterialPacks` |
| `readWidth_` | 655 | 3 | — | `ensureArchiveHistorySheet_` `ensureTrashSheet_` `findMovementById_` `modifyMovementLocked_` |
| `reapuntarColumna_` | 16912 | 12 | — | `mergeLocationsLocked_` |
| `reassignMaterial` | 6897 | 189 | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `auditLog_` `cleanDisplay_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `logError_` `newRequestId_` `normalizeString` `requireAuth_` | `processMovementInner_` `submitReassign` |
| `recordTermsAcceptance_` | 14868 | 12 | — | `saveSetupWizard` |
| `redirectUri_` | 2261 | 5 | `savedWebAppUrl_` | `getInitialData` `handleOAuthCallback_` |
| `refreshDerivedSheets_` | 9627 | 454 | `anotarRotulo_` `aplicarAEstantes_` `auditLog_` `describeMatIdFixes_` `ensureArchiveHistorySheet_` `ensureWasteSheet_` `getMaterialId` `historyValues_` `normalizeString` `parseArchiveRow` `round2_` `textCell_` `textSafeRow_` | `addMovementsBatch_` `deleteMovements` `refreshDerivedSheetsSafely_` `refreshOrDefer_` `runReconciliation_` `saveSetupWizard` `undoImport` `undoMoveBatch` |
| `refreshDerivedSheetsSafely_` | 5059 | 14 | `_clearRefreshPending_` `refreshDerivedSheets_` | `getInitialData` `processMovementInner_` |
| `refreshOrDefer_` | 4958 | 17 | `_clearRefreshPending_` `refreshDerivedSheets_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `updateConfig` |
| `refreshPending_` | 5075 | 5 | — | `getInitialData` |
| `registrarAccesoDenegado_` | 2566 | 36 | `auditLog_` `throttle_` | `requireAuth_` |
| `removedLocations_` | 17207 | 15 | — | `saveLocationLayout` |
| `removeStartHereSheet_` | 14881 | 6 | — | `saveSetupWizard` |
| `removeUser` | 16735 | 24 | `auditLog_` `basicNiega_` `requireAuth_` | `adminAction_` `processMovementInner_` `toggleSelectedUsers` |
| `removeUser_` | 11683 | 4 | `limpiarUsuarioDeConfig_` | `adminAction_` |
| `renameCategoryColumn_` | 17533 | 6 | `rewriteArchiveColumn_` | `updateConfig` |
| `renamedAppFolders_` | 1897 | 15 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `masterFolderName_` | `menuCheckInstallation` |
| `renameIncomingCategory_` | 17514 | 18 | `textCell_` | `updateConfig` |
| `renombrarCabeceras_` | 1319 | 14 | — | `ensureCoreSheets_` |
| `reportIssue` | 13982 | 71 | `auditLog_` `companySettings_` `feedbackFolderName_` `getOrCreateFolder_` `getUserRole` `loadConfig` `requireQuota_` `savedWebAppUrl_` `setVerifiedAuth_` | `submitReportIssue` |
| `requireAuth_` | 2639 | 48 | `basicApagado_` `registrarAccesoDenegado_` | `addMultiEntry` `addMultiExit` `addUser` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialLocks` `getMaterialPacks` `getOutstandingBySite` `getPmDirectory` `getRackPhotos` `getSettings` `getSpaceUsage` `getUsers` `importDriveFileIntoFolder_` `installInvariantsTrigger` `listImports` `listMaterials` `loadConfig` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `manageMaterialLocked_` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `parseImportFile` `parseIncomingEmail` `processMovementInner_` `reassignMaterial` `removeUser` `runBackupOnDemand` `runDataQualityScan` `runInvariants` `saveBasicIdentity` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `scanGmailForDeliveries` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `requireOwnerContext_` | 2830 | 21 | `basicApagado_` | `archiveOldMovementsTrigger` `checkDeploymentReady` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportTrigger` `diagnoseApp_` `invariantsNightlyTrigger` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `saveSetupWizard` `saveWebAppUrl` `showSetupWizardDialog` `testGemini_` |
| `requirePerm_` | 2809 | 13 | `adminNotifyEmail_` `rolePerms_` | `deleteMaterialPack` `deleteMovements` `manageMaterial` `modifyMovement` `saveMaterialPack` `setMaterialPrice` `undoMoveBatch` `updateConfig` |
| `requireQuota_` | 2455 | 16 | `throttle_` | `addIncoming` `deleteIncoming` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `getSetupState` `parseIncomingEmail` `pollLogin` `processMovement` `reportIssue` `resolveOwnFile_` `updateIncoming` |
| `reservedQtyFromRacks_` | 4043 | 11 | `normalizeString` | `addMovementsBatch_` `applyReservationsAndFinalize_` `getCurrentStockForItem` |
| `resolveOwnFile_` | 1788 | 26 | `getUserRole` `isFileWithinAppFolder_` `logError_` `newRequestId_` `requireQuota_` `setVerifiedAuth_` | `getPrivateFileData` `getPrivateFileThumbnail` |
| `resumenDeImportacion_` | 12395 | 19 | `hash32_` `normalizeString` | `commitImport` `parseImportFile` |
| `revisarConfigFila2_` | 3196 | 26 | — | `menuCheckInstallation` |
| `revisarUsuarios_` | 3005 | 38 | `adoptarUsuarioDeConfig_` `ensureUsersSheet_` | `menuCheckInstallation` |
| `rewriteArchiveColumn_` | 17471 | 35 | `textCell_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `renameCategoryColumn_` |
| `richTextForDocLinks_` | 11156 | 16 | — | `addMovementsBatch_` `updateDocument_` |
| `rolePerms_` | 2741 | 10 | — | `canSeeCosts_` `getInitialData` `requirePerm_` |
| `round2_` | 3337 | 3 | — | `addMovementsBatch_` `refreshDerivedSheets_` `setMaterialPrice` |
| `round6_` | 3369 | 3 | — | `addMovementsBatch_` |
| `roundQty_` | 7423 | 5 | — | `packMath_` `readPacks_` `saveMaterialPack` |
| `runBackupNow_` | 8353 | 97 | `adminNotifyEmail_` `auditLog_` `backupFolderName_` `getOrCreateFolder_` `loadConfig` `logError_` `newRequestId_` `pruneOldBackups_` `writeConfigSnapshot_` | `dailyBackupTrigger` `menuRunBackupNow` `runBackupOnDemand` |
| `runBackupOnDemand` | 8932 | 7 | `basicNiega_` `requireAuth_` `runBackupNow_` | `_backupNow` `processMovementInner_` |
| `runCheckin_` | 9012 | 92 | `basicApagado_` `companySettings_` `escHtml_` `loadConfig` | `dailyCheckinTrigger` |
| `runDailyReport_` | 9341 | 55 | `basicApagado_` `companySettings_` `dailyReportHtml_` `dailyReportMovements_` `dailyReportRecipients_` `dailyReportSettings_` `diaDelInforme_` `fechaUS_` `userDirectory_` | `dailyReportTrigger` `sendDailyReportNow` |
| `runDataQualityScan` | 19572 | 534 | `auditLog_` `dqDigitsOf_` `dqEditDistance_` `dqId_` `dqReadRows_` `getMaterialId` `loadConfig` `normalizeString` `requireAuth_` `squashKey_` `tipoDeMovimiento_` | `_runDataCheck` `processMovementInner_` |
| `runInvariants` | 19080 | 4 | `requireAuth_` `runInvariants_` | `_runInvariants` `processMovementInner_` |
| `runInvariants_` | 19085 | 297 | `buildStockFromDerivedSheets_` `buildStockSnapshot_` `movementValues_` | `invariantsNightlyTrigger` `runInvariants` |
| `runReconciliation_` | 13255 | 4 | `refreshDerivedSheets_` | `adminAction_` `menuReconcile` |
| `safeStr_` | 3327 | 5 | — | `getIncoming` |
| `saldarEstantes_` | 4280 | 34 | — | `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `sanitizeErrorContext_` | 13719 | 10 | — | `logError_` |
| `saveAvgCostUpdates_` | 11751 | 32 | `getMaterialId` `textCell_` | `addMovementsBatch_` `setMaterialPrice` |
| `saveBasicIdentity` | 300 | 24 | `basicApagado_` `getUserRole` `requireAuth_` `setVerifiedAuth_` | `_quienGuardar` |
| `saveColumnPrefs` | 17048 | 23 | `auditLog_` `requireAuth_` | `finishColEdit` `processMovementInner_` `resetColEdit` |
| `saveCompanyProfile` | 17079 | 40 | `auditLog_` `companySettings_` `docsFolderName_` `getOrCreateFolder_` `publicCompany_` `requireAuth_` `trashFileQuietly_` | `_saveCompanyProfile` `processMovementInner_` |
| `saveDailyReportSettings` | 9517 | 24 | `auditLog_` `ensureDailyReportTrigger_` `getDailyReportSettings` `requireAuth_` | `_saveDailyReport` `processMovementInner_` |
| `savedWebAppUrl_` | 2226 | 3 | — | `invitarUsuario_` `redirectUri_` `reportIssue` |
| `saveLocationLayout` | 17150 | 53 | `auditLog_` `forgetRackPhotos_` `locationBlockReason_` `locationUsage_` `removedLocations_` `requireAuth_` `writeConfigColumns_` | `_locMarkDirty` `processMovementInner_` |
| `saveMaterialPack` | 7474 | 38 | `auditLog_` `ensurePacksSheet_` `requireAuth_` `requirePerm_` `roundQty_` `textSafeRow_` | `_packSave` `_packsPanelAdd` `_packsPanelEdit` `processMovementInner_` |
| `saveSetupWizard` | 1334 | 138 | `auditLog_` `companySettings_` `docsFolderName_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureUsersSheet_` `folderPrefixFor_` `getOrCreateFolder_` `organizeDriveFolders_` `recordTermsAcceptance_` `refreshDerivedSheets_` `removeStartHereSheet_` `requireAuth_` `requireOwnerContext_` `setVerifiedAuth_` `textCell_` `writeConfigColumn_` `writeConfigColumns_` | `wizFinish` |
| `saveWebAppUrl` | 14973 | 23 | `requireOwnerContext_` | `selfActivateWebApp_` |
| `scanGmailForDeliveries` | 20840 | 75 | `basicNiega_` `isGmailScanEnabled` `parseEmailsBatch_` `requireAuth_` | — |
| `selfActivateWebApp_` | 15145 | 96 | `_findWebAppDeploymentId_` `_scriptApiRequest_` `auditLog_` `idDeDespliegue_` `saveWebAppUrl` | `menuActivateWebApp` |
| `sendBatchNotifyEmail_` | 6526 | 50 | `basicApagado_` `companySettings_` | `addMovementsBatch_` |
| `sendDailyReportNow` | 9544 | 11 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` `runDailyReport_` | `_sendDailyReportNow` `processMovementInner_` |
| `sendPmGroupedEmails_` | 10211 | 41 | `basicApagado_` `companySettings_` `displayName` `getPmDirectory` | `addMultiEntry` |
| `serverSecret_` | 2236 | 6 | — | `makeSessionToken_` `menuCheckInstallation` `verifySessionToken_` |
| `setAiKey` | 2082 | 110 | `auditLog_` `basicNiega_` `geminiErrorText_` `geminiFetch_` `requireAuth_` | `_aiRemoveKey` `_aiSaveKey` `processMovementInner_` |
| `setBackupEnabled` | 8907 | 20 | `auditLog_` `backupEnabled_` `basicNiega_` `dailyBackupTrigger` `ensureBackupTrigger_` `requireAuth_` | `_toggleBackup` `processMovementInner_` |
| `setMaterialPrice` | 11827 | 41 | `auditLog_` `canSeeCosts_` `cleanDisplay_` `getMaterialId` `loadConfig` `requireAuth_` `requirePerm_` `round2_` `saveAvgCostUpdates_` | `_guardarPrecio` `processMovementInner_` |
| `setMonitoredMaterials` | 21222 | 12 | `requireAuth_` | `processMovementInner_` `saveMonitorSettings` |
| `setRolePerms` | 2752 | 11 | `auditLog_` `basicNiega_` `requireAuth_` | `_savePermSwitch` `processMovementInner_` |
| `setVerifiedAuth_` | 2527 | 1 | — | `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyReportTrigger` `diagnoseApp_` `getInitialData` `getOutstandingBySite` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `processMovement` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `saveSetupWizard` |
| `setWarehouseRoleLabel` | 2773 | 10 | `auditLog_` `requireAuth_` `warehouseRoleLabel_` | `_saveWarehouseRoleLabel` `processMovementInner_` |
| `sheetLink_` | 14688 | 4 | — | `createStartHereSheet_` |
| `shortStockTag_` | 4907 | 10 | — | `addMovementsBatch_` |
| `showSetupWizardDialog` | 14894 | 21 | `explainDialogPermission_` `requireOwnerContext_` | `onOpen` |
| `spaceEstimate_` | 8712 | 70 | — | `getSpaceUsage` |
| `squashKey_` | 19546 | 3 | `normalizeString` | `runDataQualityScan` |
| `statusForMoveType_` | 16155 | 11 | — | `addMovementsBatch_` `menuNormalizeStatus` |
| `stockAfterParaIds_` | 4998 | 38 | `applyReservationsAndFinalize_` `buildStockFromDerivedSheets_` `getActiveLocksMap_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `sugerirUbicacion_` | 5257 | 9 | `distanciaEdicion_` `normalizeString` | `addMovementsBatch_` |
| `sysDismissedSet_` | 13515 | 9 | `sysDismissKey_` | `getSystemActivity_` |
| `sysDismissKey_` | 13511 | 3 | — | `dismissSystemCard` `sysDismissedSet_` |
| `testGemini_` | 20824 | 15 | `geminiModel_` `geminiUrl_` `requireOwnerContext_` | — |
| `textCell_` | 3304 | 5 | — | `addUser` `addUser_` `auditLog_` `backfillMovementIds_` `invariantsLog_` `lockMaterial` `logError_` `managePmDirectory` `menuNormalizeStatus` `moverReservasDeTraslados_` `refreshDerivedSheets_` `renameIncomingCategory_` `rewriteArchiveColumn_` `saveAvgCostUpdates_` `saveSetupWizard` `textSafeRow_` `updateConfig` `updateMinStockBulk` `updateMinStock_` `updateTruck_` `updateUser` `uploadRackPhoto` `writeConfigColumns_` `writeMovIdColumn_` |
| `textSafeRow_` | 3320 | 3 | `textCell_` | `addIncoming` `addMovementsBatch_` `borrarFilasEnTanda_` `escribirHojaCompleta_` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `refreshDerivedSheets_` `saveMaterialPack` `updateIncoming` `writeConfigSnapshot_` |
| `throttle_` | 2430 | 24 | — | `heartbeat` `registrarAccesoDenegado_` `requireQuota_` |
| `tipoDeMovimiento_` | 7200 | 9 | — | `buildStockSnapshot_` `getCurrentStockForItem` `getOutstandingBySite` `parseArchiveRow` `runDataQualityScan` |
| `tirarALaPapeleraDeDrive_` | 10857 | 30 | `basicApagado_` `isFileWithinAppFolder_` `logError_` `newRequestId_` | `deleteRackPhoto` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `totalEnEstantes_` | 4268 | 5 | — | `applyMovementToSnapshot_` `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `totalesDelTablero_` | 10088 | 6 | — | `getInitialData` |
| `trashDroppedDocs_` | 10892 | 27 | `docIdSigueEnUso_` `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `updateDocument_` |
| `trashFileQuietly_` | 17135 | 4 | — | `saveCompanyProfile` |
| `ubicacionDeLlegada_` | 5240 | 7 | `cuentaComoAjuste_` | `addMovementsBatch_` |
| `undoImport` | 13022 | 64 | `auditLog_` `borrarFilasEnTanda_` `esDeLaImportacion_` `movimientosEditados_` `refreshDerivedSheets_` `requireAuth_` `withStockLock_` | `_undoImport` `processMovementInner_` |
| `undoMoveBatch` | 13172 | 82 | `auditLog_` `borrarFilasEnTanda_` `buildStockSnapshot_` `getActiveLocksMap_` `getMaterialId` `logError_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_vacDeshacerAhora` `processMovementInner_` |
| `uniqueMovId_` | 13313 | 8 | `newMovId_` | `addMovementsBatch_` `backfillMovementIds_` `dedupeMovementIds_` |
| `unlockMaterial` | 10634 | 65 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMaterial` `processMovementInner_` |
| `unlockMaterials` | 10716 | 43 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMany` `processMovementInner_` |
| `updateConfig` | 17570 | 185 | `archiveOldMovements` `auditLog_` `cleanDisplay_` `ensureArchiveHistorySheet_` `ensureArchiveTrigger_` `refreshOrDefer_` `renameCategoryColumn_` `renameIncomingCategory_` `requireAuth_` `requirePerm_` `textCell_` `withStockLock_` | `_cfgAddValue` `_cfgCall` `_saveArchiveCutoff` `processMovementInner_` |
| `updateDocument_` | 10921 | 83 | `richTextForDocLinks_` `trashDroppedDocs_` `uploadDocGroups_` `uploadFiles_` | `processMovementInner_` |
| `updateIncoming` | 18966 | 51 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_alsoArrivedSave` `processMovementInner_` `saveIncomingItem` |
| `updateMinStock_` | 11688 | 12 | `textCell_` | `adminAction_` |
| `updateMinStockBulk` | 11706 | 32 | `auditLog_` `requireAuth_` `textCell_` | `processMovementInner_` `saveMonitorSettings` |
| `updateTruck_` | 11612 | 13 | `textCell_` | `adminAction_` |
| `updateUser` | 16671 | 63 | `auditLog_` `basicNiega_` `requireAuth_` `textCell_` | `_guardarUsuario_` `processMovementInner_` `toggleSelectedUsers` |
| `uploadDocGroups_` | 11337 | 66 | `docsFolderName_` `getOrCreateFolder_` `importDriveFileIntoFolder_` `photosToDocPdf_` | `addMovementsBatch_` `updateDocument_` |
| `uploadFiles_` | 11173 | 19 | `docsFolderName_` `getOrCreateFolder_` | `addMovementsBatch_` `updateDocument_` `uploadIncomingDoc_` |
| `uploadIncomingDoc_` | 18956 | 9 | `uploadFiles_` | `addIncoming` `updateIncoming` |
| `uploadRackPhoto` | 11051 | 55 | `auditLog_` `basicNiega_` `docLinkFileId_` `docsFolderName_` `ensureRackPhotosSheet_` `getOrCreateFolder_` `requireAuth_` `textCell_` `tirarALaPapeleraDeDrive_` | `_handleRackPhotoFileChange` `processMovementInner_` |
| `userDirectory_` | 16486 | 19 | — | `getInitialData` `runDailyReport_` |
| `verifySessionToken_` | 2303 | 12 | `serverSecret_` | `getUserRole` |
| `warehouseRoleLabel_` | 2768 | 4 | — | `getInitialData` `setWarehouseRoleLabel` |
| `withStockLock_` | 4823 | 8 | — | `addIncoming` `applyDataQualityFix` `backfillMovementIds_` `deleteIncoming` `deleteMovements` `manageMaterial` `mergeConfigValues` `mergeLocations` `modifyMovement` `undoImport` `undoMoveBatch` `updateConfig` `updateIncoming` |
| `writeConfigColumn_` | 1476 | 3 | `writeConfigColumns_` | `commitImport` `mergeConfigValuesLocked_` `saveSetupWizard` |
| `writeConfigColumns_` | 1526 | 99 | `logError_` `newRequestId_` `textCell_` | `commitImport` `mergeLocationsLocked_` `saveLocationLayout` `saveSetupWizard` `writeConfigColumn_` |
| `writeConfigSnapshot_` | 8517 | 62 | `textSafeRow_` | `runBackupNow_` |
| `writeMovIdColumn_` | 13325 | 12 | `ensureArchiveWidth_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` |

## Navegador — `Index_v3_fixed.html`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_abrirCamposMas` | 15095 | 4 | `_plegarCamposSinUso` | — |
| `_accountSwitcherHtml` | 37039 | 12 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_activeTab` | 11162 | 7 | — | `renderAll` `submitReportIssue` |
| `_acWrite` | 16323 | 59 | `_btnBusy` `_btnReset` `_busyDelay` `_humanErr` `_isBusyError` `_marcarAplazable` `_progStep` `_wqPump` `processMovement` `showToast` | `_alsoArrivedSave` `_doUnlockMaterial` `_dqApply` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_matCall` `_rehacerReserva` `_restoreMovement` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `toggleSelectedUsers` |
| `_addRejectedFileChip` | 27517 | 13 | `_updateDocPhotoCount` | `_handlePhotoFiles` |
| `_aiRemoveKey` | 21736 | 13 | `_h` `_loadAiStatus` `_showConfirm` `processMovement` `setAiKey` `showToast` | `_drawAiBox` |
| `_aiSaveKey` | 21690 | 36 | `_btnBusy` `_btnDone` `_h` `_loadAiStatus` `processMovement` `setAiKey` `showToast` | `_aiShowForm` |
| `_aiSetupFromEmail` | 21730 | 5 | `closeModal` `openSettingsModal` | `runEmailImport` |
| `_aiShowForm` | 21669 | 20 | `_aiSaveKey` `_loadAiStatus` | `_drawAiBox` |
| `_ajustesAbiertos` | 19595 | 4 | — | `_refrescarAjustesAbiertos` |
| `_alertasDeStock` | 11290 | 51 | — | `_monPintarResumen` `renderStats` |
| `_alsoArrivedCandidates` | 36037 | 17 | `_incMatchesMove` `_incStillPending` | `_offerAlsoArrived` |
| `_alsoArrivedClose` | 36089 | 5 | — | `_alsoArrivedSave` |
| `_alsoArrivedSave` | 36095 | 47 | `_acWrite` `_alsoArrivedClose` `_h` `_progFinLlegadas` `_progStart` `_reloadWhenIdle` `renderAll` `updateIncoming` | — |
| `_anchoDeclarado` | 9105 | 6 | — | `_fijarMinTabla` |
| `_anclaDeAviso` | 29201 | 4 | `_anclaDeCampo` | `_ranuraDeUbicacion` |
| `_anclaDeCampo` | 28109 | 4 | — | `_anclaDeAviso` `_cfgHintFor` `_maybeOfferCfgAdd` |
| `_announceSystemActivity` | 37941 | 20 | `_renderSysDeck` `_renderTodoDeck` `_sysRutina` | `loadDataFromGoogle` |
| `_aplicarCandados` | 30045 | 10 | `_rebuildLocksIndex` | `_doUnlockMany` `_doUnlockMaterial` |
| `_aplicarStockDelServidor` | 10863 | 26 | `renderAll` | `_doDeleteMovementRow` `_propagarALaEntrada` `_vacSubmit` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_applyAiResultToEntryModal` | 36373 | 35 | `checkStock` `updateLocTotal` `updateMatList` `updateNotifyPreview` | `aiExtractFromModal` |
| `_applyAiResultToIncomingModal` | 36438 | 21 | — | `aiExtractFromIncoming` |
| `_applyCfgChangeLocally` | 24941 | 59 | `_renderSettingsTab` `loadDataFromGoogle` `refreshCategoryDropdowns` `refreshDropdowns` | `_cfgCall` |
| `_applyColumnPrefs` | 9007 | 1 | `renderColHead` | `_applyData` |
| `_applyData` | 37648 | 37 | `_applyColumnPrefs` `_applyWarehouseRoleLabel` `_ordenarCatalogos` `_quienPreguntar` `_rebuildLocksIndex` `_refreshOpenRackDrawer` | `loadDataFromGoogle` |
| `_applyExitMatSuggest` | 18873 | 11 | `autoFillExitMatRows` `syncExitRackAvail` | — |
| `_applyIncomingSuggest` | 17675 | 34 | `_checkPriceChange` `_fillSharedFromData` `_fillSharedFromHistory` `syncMatLineQty` | `_clickIncomingSuggest` |
| `_applyMatChangeLocally` | 26177 | 61 | `_filterMatList` | `_matCall` |
| `_applyMergeLocally` | 24403 | 30 | `refreshDropdowns` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` |
| `_applyMorningGreeting` | 36213 | 6 | `_timeOfDayGreeting` | `showMorningPopup` |
| `_applyMoveMaterial` | 31612 | 66 | `_soleRackFor` `_syncAdjustCount` `_syncMoveMatTotal` `_updateMoveSubmitState` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitMatNameList` `updateMatLineNameList` `updateMultiExitTotal` `updateMultiMatTotal` `validateTransferRows` | `_moveTypeBarClick` |
| `_applyRowMode` | 8466 | 15 | `_rowModeHint` | `_clearRowModes` `_mountRowMode` `setRowMode` |
| `_applyStockSuggest` | 18455 | 15 | `_ayudaDeNombres` `_fillSharedFromHistory` | — |
| `_applySysActSpot` | 20117 | 10 | — | `_renderSystemTab` |
| `_applyWarehouseRoleLabel` | 37740 | 4 | — | `_applyData` `_saveWarehouseRoleLabel` |
| `_arrastrarParaOrdenar` | 27445 | 46 | — | `addDocGroup` |
| `_attachMatLocQtyListener` | 17342 | 4 | `syncMatLineQty` | `addLocRowMat` |
| `_avatarColor` | 41079 | 5 | — | `_setAccountIdentity` |
| `_avisarUbicacion` | 29240 | 89 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_comoSeGuarda` `_he` `_quitarAvisoUbic` `_ranuraDeUbicacion` `_ubicacionesConocidas` `showToast` | `_avisarUbicacionAlParar` |
| `_avisarUbicacionAlParar` | 29347 | 10 | `_avisarUbicacion` `_quitarAvisoUbic` | — |
| `_avisoDeAntiguedad` | 41455 | 22 | `_mesesDesde` | `openEditMovModal` |
| `_ayudaDeNombres` | 18417 | 4 | `_sugAbrir` `_sugCerrar` | `_applyStockSuggest` `_checkStockSuggest` `_fueraAplicar` `_fueraOrigenAuto` `_fueraSugerir` `setModalType` |
| `_backupNow` | 22065 | 14 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_loadBackupStatus` `processMovement` `runBackupOnDemand` `showToast` | `_drawBackupBox` |
| `_barraArriba` | 37755 | 38 | `_medirBarras` | `_checkVersionMatch` `_connDatosAlDia` `setConnStatus` |
| `_barraMarcados` | 23162 | 141 | `_escAttr` `_he` `_vigilarGuardar` | `_catBarra` `_cfgPickBarra` `_locBarra` `_matBarra` `_pmDirBarra` |
| `_basicApagarAjuste` | 40215 | 7 | `_basicApagarZona` `_basicEncenderZona` | `_pintarAjustes` |
| `_basicApagarSecciones` | 39616 | 6 | `_basicApagarZona` | `_renderSystemTab` |
| `_basicApagarZona` | 39548 | 20 | `_proPitch` | `_basicApagarAjuste` `_basicApagarSecciones` `_basicPintar` |
| `_basicCandado` | 40103 | 16 | `_proPitch` | `_basicPintar` |
| `_basicEncenderZona` | 39624 | 5 | — | `_basicApagarAjuste` |
| `_basicPestanaFuera` | 40234 | 5 | `_proPitch` | `showTab` |
| `_basicPintar` | 40127 | 61 | `_basicApagarZona` `_basicCandado` `_filterSettingsSidebar` | `applyRoleUI` |
| `_boneyardDe` | 14646 | 5 | `_normKey` | `_boneyardSync` |
| `_boneyardMarca` | 14613 | 15 | `_escAttr` `_he` | `renderStock` |
| `_boneyardSync` | 14654 | 19 | `_boneyardDe` `_he` `_origProjMostrar` | `setModalType` |
| `_borrarCache` | 37640 | 7 | — | `_signOut` |
| `_borrarEnTanda` | 13562 | 15 | `_progFinBorrado` `_progPararOfrecer` `_progStart` `_tandaPaso` | `deleteSelectedMovements` |
| `_btnBusy` | 38452 | 46 | `_btnHideSiblings` `_he` | `_acWrite` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_catBarra` `_cfgAddInline` `_cfgCardAction` `_cfgPickBarra` `_commitImport` `_devolverLosQueSiguen` `_doDeleteIncomingItem` `_dqApply` `_eiSave` `_emailSaveAll` `_emptyTrash` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_loadOlderHistoryClicked` `_locBarra` `_locMarkDirty` `_matBarra` `_packsPanelAdd` `_packsPanelDelete` `_rebuildStockNow` `_restoreMovement` `_runDataCheck` `_runInvariants` `_saveCompanyProfile` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_turnOnInvariants` `_undoImport` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `runEmailImport` `saveEditMov` `saveIncomingItem` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` |
| `_btnDone` | 38641 | 7 | `_btnReset` | `_aiSaveKey` `_backupNow` `_dqApply` `_guardarPrecio` `_guardarUsuario_` `_incomingDeleted` `_packsPanelDelete` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_submitAttachmentYa` `_vacSubmit` `deleteUserPermanently` `saveIncomingItem` `submitReassign` |
| `_btnHideSiblings` | 38204 | 14 | — | `_btnBusy` |
| `_btnLabel` | 38634 | 6 | `_btnReset` | `_avisarUbicacion` `_cfgAddInline` `_cfgCardAction` `_commitImport` `_eiSave` `_emailSaveAll` `_locMarkDirty` `_mergeFailed` `_rebuildStockNow` `_rotuloHistorico` `_runInvariants` `_saveCompanyProfile` `_turnOnInvariants` `runEmailImport` `saveEditMov` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReportIssue` `wizFinish` |
| `_btnReset` | 38593 | 17 | `_btnShowSiblings` | `_acWrite` `_backupNow` `_btnDone` `_btnLabel` `_busyRetry` `_doDeleteIncomingItem` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarUsuario_` `_packsPanelAdd` `_restoreMovement` `_runDataCheck` `_submitAttachmentYa` `_undoImport` `_vigilarVentanasQueSeAbren` `closeModal` `saveIncomingItem` `submitReassign` |
| `_btnShowSiblings` | 38219 | 11 | — | `_btnReset` |
| `_buildRackMap` | 29601 | 16 | `nt` | `_refreshOpenRackDrawer` `openMoveContents` `openRackDrawer` `renderWarehouseMap` |
| `_buildStockDetailPanel` | 32445 | 33 | `_he` | `renderStats` |
| `_buscarGemelo` | 15649 | 22 | `_normKey` `_plegarConfundibles` | `_primerGemelo` |
| `_buscarTambienEnElArchivo` | 13145 | 3 | `_loadOlderHistoryClicked` | `renderMovements` |
| `_busyDelay` | 16129 | 4 | — | `_acWrite` `_busyRetry` `_doDeleteMovementRow` `_tandaPaso` |
| `_busyRetry` | 16401 | 21 | `_btnBusy` `_btnReset` `_busyDelay` `_isBusyError` `_setModalBusy` `showToast` | `_doDeleteIncomingItem` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` |
| `_busyText` | 15447 | 5 | — | — |
| `_cacheDuenyo` | 37605 | 6 | — | `_loadCache` `_saveCache` |
| `_camaraOtraVez` | 27415 | 6 | — | `addDocGroup` |
| `_camposMas` | 15037 | 1 | — | `_plegarCamposSinUso` |
| `_camposSinUso` | 15041 | 15 | — | `_plegarCamposSinUso` |
| `_candPulsado` | 32109 | 7 | `_doUnlockMaterial` `_findLock` `openLockModal` | — |
| `_canSeeCosts` | 7783 | 3 | — | `_matLineTpl` `_renderPricesTab` `renderProjectView` `renderStats` |
| `_cargarCharts` | 37545 | 28 | — | `drawInventoryCharts` |
| `_catBarra` | 23351 | 67 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_catMarcadas` `_cfgCall` `_h` `_mergeFailed` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_renderCategoriesTab` |
| `_categoriaDesconocida` | 15833 | 20 | `_showConfirm` | `_errorConocido` |
| `_catHelperHtml` | 8158 | 4 | `openCategorySettings` | `_matLineTpl` `addExitMatLine` |
| `_catLabelFor` | 11844 | 13 | `nt` | `renderStock` |
| `_catMarcadas` | 23345 | 5 | — | `_catBarra` |
| `_catOptions` | 8083 | 5 | `_he` | `_catOptionsElegir` `openReassignModal` `refreshCategoryDropdowns` |
| `_catOptionsElegir` | 8110 | 5 | `_catOptions` | `addExitMatLine` `refreshCategoryDropdowns` |
| `_celdaDeTarjeta` | 8992 | 8 | `_colLabel` `_escAttr` | `renderMovements` `renderStock` |
| `_cerrarEditorDeColumnas` | 9172 | 8 | `_colCfg` `_setColBarMode` | `_wireTarjetas` |
| `_cerrarYSeguir` | 27169 | 5 | `_marcarGuardando` `closeModal` | `submitMultiEntry` |
| `_cfgAdd` | 24862 | 11 | `_cfgCall` | `_pintarAjustes` `_renderCategoriesTab` |
| `_cfgAddAll` | 28552 | 28 | `_cfgAddValue` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `_showConfirm` | `_paintDeck` |
| `_cfgAddInline` | 29029 | 16 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_unqueueCfgAdd` `showToast` | `_maybeOfferCfgAdd` |
| `_cfgAddValue` | 29003 | 25 | `_comoSeGuarda` `_h` `processMovement` `refreshDropdowns` `updateConfig` | `_avisarUbicacion` `_cfgAddAll` `_cfgAddInline` `_cfgCardAction` `_crearUbicacionYSeguir` |
| `_cfgCall` | 24904 | 36 | `_applyCfgChangeLocally` `_cfgSetBusy` `_h` `_humanErr` `_isBusyError` `_itemsBy` `_rowLeaveAll` `_settingMsg` `processMovement` `updateConfig` | `_catBarra` `_cfgAdd` `_cfgPickBarra` |
| `_cfgCardAction` | 28614 | 60 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_cfgHayVuelo` `_cfgKey` `_deckCardLeave` `_dismissCfgAdd` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `showToast` | `_paintDeck` `_syncCfgBell` |
| `_cfgHayVuelo` | 28611 | 1 | — | `_cfgCardAction` |
| `_cfgHintFor` | 28114 | 4 | `_anclaDeCampo` | `_clearCfgHint` |
| `_cfgKey` | 28203 | 1 | — | `_cfgCardAction` `_clearTypedCfgValue` `_dismissCfgAdd` `_noteTypedCfgValue` `_recomputeCfgDeck` `_renderCfgDeck` `_syncCfgBell` `_unqueueCfgAdd` |
| `_cfgKnownValues` | 28035 | 11 | — | `_maybeOfferCfgAdd` `_recomputeCfgDeck` `_renderCfgDeck` |
| `_cfgMarcados` | 23017 | 5 | — | `_cfgPickBarra` |
| `_cfgNorm` | 24207 | 3 | — | `_cfgSimilar` `_simGroupKey` |
| `_cfgPickBarra` | 23030 | 71 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_cfgCall` `_cfgMarcados` `_h` `_itemsBy` `_mergeFailed` `_rowLeaveAll` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_cfgPickWire` |
| `_cfgPickWire` | 23023 | 6 | `_cfgPickBarra` | `_pintarAjustes` |
| `_cfgScheduleDim` | 28805 | 6 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_cfgSetBusy` | 24893 | 11 | — | `_cfgCall` |
| `_cfgSimilar` | 24215 | 29 | `_cfgNorm` | `_renderSimilarGroups` |
| `_cfgWake` | 28812 | 5 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_checkExitMatSuggest` | 18845 | 27 | `_he` `_materialesParecidos` `_positionSuggestBox` `nt` | `addExitMatLine` |
| `_checkIncomingSuggest` | 17591 | 56 | `_clickIncomingSuggest` `_clickStockMatchSuggest` `_escAttr` `_incQtyText` `_incStillPending` `_isoDate` `_positionSuggestBox` `_stockMatchesFor` `nt` | `_matLineTpl` |
| `_checkPriceChange` | 17565 | 25 | `_normKey` | `_applyIncomingSuggest` `_clickStockMatchSuggest` `_matLineTpl` |
| `_checkStockSuggest` | 18422 | 32 | `_ayudaDeNombres` `_fueraSugerir` `_he` `_materialesParecidos` `_positionSuggestBox` `nt` | — |
| `_checkVersionMatch` | 37803 | 25 | `_barraArriba` | `loadDataFromGoogle` |
| `_cierreDeTanda` | 16277 | 11 | `_h` `_reloadWhenIdle` `processMovement` | `_delPump` `_wqPump` |
| `_cifraPorUnidad` | 11372 | 22 | — | `renderStats` |
| `_classifyLocation` | 29631 | 10 | — | `renderWarehouseMap` |
| `_clearCfgHint` | 28119 | 4 | `_cfgHintFor` | `_maybeOfferCfgAdd` |
| `_clearEditGapMarks` | 41375 | 8 | — | `_fillEditGapsFromHistory` |
| `_clearErrorLog` | 24645 | 37 | `_drawErrorLog` `_h` `_showConfirm` `clearErrorLog` `processMovement` `showToast` | `_drawErrorLog` |
| `_clearMovSelection` | 13311 | 8 | `_syncMovSelectAll` `_updateMovActionBar` | `saveEditMov` `showTab` |
| `_clearRowModes` | 22908 | 9 | `_applyRowMode` | `closeModal` `openSettingsModal` `showTab` `switchSettingsTab` |
| `_clearTypedCfgValue` | 28178 | 8 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_clickIncomingSuggest` | 17669 | 5 | `_applyIncomingSuggest` | `_checkIncomingSuggest` |
| `_clickStockMatchSuggest` | 17656 | 11 | `_checkPriceChange` `_fillSharedFromHistory` | `_checkIncomingSuggest` |
| `_coClearLogo` | 20039 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_coCurrentLogoUrl` | 19815 | 5 | — | `_coLogoBoxHtml` `_renderCompanyTab` |
| `_colBarEl` | 9140 | 1 | — | `_setColBarMode` |
| `_colCfg` | 8774 | 1 | — | `_cerrarEditorDeColumnas` `_colDef` `_colHeadRowHtml` `_colHidden` `_colOrder` `_defaultColOrder` `_fijarMinTabla` `_migratedHidden` `_saveColView` `_wireColEdit` `finishColEdit` `renderColHead` `resetColEdit` `toggleColEdit` |
| `_colDef` | 8964 | 5 | `_colCfg` | `_colHeadRowHtml` `_colLabel` `_colOrder` `finishColEdit` |
| `_colHeadRowHtml` | 9011 | 67 | `_colCfg` `_colDef` `_colHidden` `_colLabel` `_colOrder` `_colSuppressed` `_escAttr` `_he` | `renderColHead` `renderMovements` |
| `_colHidden` | 8876 | 8 | `_colCfg` `_mergedHidden` `_migratedHidden` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colLabel` | 9001 | 5 | `_colDef` `_labelKey` | `_celdaDeTarjeta` `_colHeadRowHtml` |
| `_collectDocGroups` | 27733 | 21 | — | `submitAttachment` `submitMultiEntry` |
| `_coLogoBoxHtml` | 19821 | 10 | `_coCurrentLogoUrl` `_escAttr` | `_renderCompanyTab` |
| `_coLogoPick` | 20029 | 9 | `_renderCompanyTab` `_resizeLogoFile` | `_renderCompanyTab` |
| `_colOrder` | 8799 | 48 | `_colCfg` `_colDef` `_defaultColOrder` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colSuppressed` | 8870 | 5 | — | `_colHeadRowHtml` `_visibleColCount` `renderStock` |
| `_commitImport` | 22645 | 64 | `_btnBusy` `_btnLabel` `_drawImportHistory` `_h` `_impEstado` `_numMiles` `_progEnd` `_progStart` `commitImport` `loadDataFromGoogle` `processMovement` `showToast` | `_impPintarTabla` |
| `_comoSeGuarda` | 28999 | 3 | — | `_avisarUbicacion` `_cfgAddValue` `_crearUbicacionYSeguir` |
| `_compressImage` | 27661 | 70 | — | `_handlePhotoFiles` `_handleRackPhotoFileChange` |
| `_confirmCancel` | 41271 | 5 | — | — |
| `_confirmOk` | 41266 | 5 | — | — |
| `_connDatosAlDia` | 40450 | 8 | `_barraArriba` | `loadDataFromGoogle` |
| `_costLabelFor` | 16974 | 4 | — | `_matLineTpl` `_syncCostLabel` |
| `_coUndoLogo` | 20040 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_countMoveMaterialLines` | 11824 | 16 | — | `_moveTypeBarClick` |
| `_crearUbicacionYSeguir` | 15586 | 19 | `_cfgAddValue` `_comoSeGuarda` `showToast` | `_ubicacionDesconocida` |
| `_csvCell` | 29553 | 5 | — | `exportMovementsCSV` `exportProjectCSV` |
| `_dataUrlToBlob` | 31833 | 9 | — | `openMediaPreview` |
| `_dayLabel` | 34315 | 5 | — | `renderIncomingWeekGrid` |
| `_debounce` | 39177 | 4 | — | — |
| `_deckAnclarFondo` | 28885 | 14 | `_deckSoltarFondo` `_deckTopado` | `_deckApply` |
| `_deckApply` | 28900 | 18 | `_cfgScheduleDim` `_cfgWake` `_deckAnclarFondo` `_deckSoltarFondo` | `_deckEnter` `_deckLeave` `_deckTogglePin` |
| `_deckCardLeave` | 28339 | 6 | `_deckSalidaMs` | `_cfgCardAction` `_dismissSysCard` `_unqueueCfgAdd` |
| `_deckEnter` | 28919 | 5 | `_deckApply` | — |
| `_deckLeave` | 28925 | 4 | `_deckApply` | — |
| `_deckSalidaMs` | 28314 | 9 | — | `_deckCardLeave` |
| `_deckSoltarFondo` | 28880 | 4 | — | `_deckAnclarFondo` `_deckApply` |
| `_deckTogglePin` | 28930 | 4 | `_deckApply` | — |
| `_deckTopado` | 28875 | 4 | — | `_deckAnclarFondo` |
| `_defaultColOrder` | 8776 | 1 | `_colCfg` | `_colOrder` `resetColEdit` |
| `_delEnqueue` | 13794 | 1 | `_delPump` | `_doDeleteMovementRow` |
| `_delPump` | 13796 | 9 | `_cierreDeTanda` | `_delEnqueue` |
| `_devolverLosQueSiguen` | 38443 | 8 | `_btnBusy` | `_renderSettingsTab` `renderAll` |
| `_dismissCfgAdd` | 28211 | 5 | `_cfgKey` `_loadDismissed` | `_cfgCardAction` |
| `_dismissNudge` | 10096 | 7 | `_nudgeQuietFor` | `_showSetupNudge` |
| `_dismissSimGroup` | 24257 | 5 | `_loadSimDismissed` `_simGroupKey` | `_wireSimilarGroups` |
| `_dismissSysCard` | 37906 | 22 | `_deckCardLeave` `_h` `_renderSysDeck` `dismissSystemCard` `processMovement` | `_paintDeck` `_syncCfgBell` |
| `_displayRole` | 7779 | 1 | — | `_roleBadge` `_setAccountIdentity` `renderActiveUsers` |
| `_distanciaTexto` | 36736 | 16 | — | `_dominioParecido` |
| `_docsAbrir` | 27767 | 7 | — | `_docsPlegar` |
| `_docsConContenido` | 27778 | 10 | — | `_docsPlegar` |
| `_docsPlegar` | 27789 | 8 | `_docsAbrir` `_docsConContenido` | `resetDocBuilder` |
| `_doDeleteIncomingItem` | 33960 | 34 | `_btnBusy` `_btnReset` `_busyRetry` `_h` `_incomingDeleted` `_stripTags` `deleteIncoming` `processMovement` `showToast` | `deleteIncomingItem` |
| `_doDeleteMovementRow` | 13810 | 144 | `_aplicarStockDelServidor` `_busyDelay` `_delEnqueue` `_h` `_hayMasEscrituras` `_isBusyError` `_isGoneError` `_marcarAplazable` `_movPorClave` `_movRowEl` `_progStep` `_reloadWhenIdle` `_rowLeave` `_stripTags` `_sysCacheDrop` `manageMaterial` `processMovement` `renderAll` `showToast` | `deleteMovementRow` `deleteSelectedMovements` |
| `_dominioParecido` | 36753 | 19 | `_distanciaTexto` | `saveUser` |
| `_doUnlockMany` | 30056 | 44 | `_aplicarCandados` `_h` `_repintarCajonSiProcede` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `showToast` `unlockMaterials` | `releaseEmptyReservationsConfirm` |
| `_doUnlockMaterial` | 32316 | 75 | `_acWrite` `_aplicarCandados` `_h` `_humanErr` `_lockById` `_rebuildLocksIndex` `_rehacerReserva` `_repintarTrasReserva` `_stripTags` `showToast` `unlockMaterial` | `_candPulsado` `unlockMaterialConfirm` |
| `_downloadImportTemplate` | 22173 | 9 | — | `_renderImportTab` |
| `_dqApply` | 21589 | 48 | `_acWrite` `_btnBusy` `_btnDone` `_h` `_reloadWhenIdle` `applyDataQualityFix` | `_dqCard` |
| `_dqCard` | 21398 | 162 | `_dqApply` `_escAttr` `_he` | `_drawDataCheck` |
| `_drawAiBox` | 21653 | 15 | `_aiRemoveKey` `_aiShowForm` `_he` | `_loadAiStatus` |
| `_drawBackupBox` | 21931 | 113 | `_backupNow` `_fmtWhen` `_he` `_toggleBackup` | `_loadBackupStatus` `_toggleBackup` |
| `_drawDailyReport` | 21189 | 55 | `_he` `_hourLabel` `_saveDailyReport` `_sendDailyReportNow` `_vigilarGuardar` | `_loadDailyReport` `_saveDailyReport` |
| `_drawDataCheck` | 21561 | 27 | `_dqCard` `_runDataCheck` | `_renderSystemTab` `_runDataCheck` |
| `_drawErrorLog` | 24583 | 58 | `_clearErrorLog` `_errLogFilaHtml` `_errLogPintarContador` `_he` `_refrescarErrorLog` | `_clearErrorLog` `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` `_renderErrorLogTab` |
| `_drawImportHistory` | 22730 | 27 | `_escAttr` `_fmtWhen` `_he` `_loadImportHistory` `_undoImport` | `_commitImport` `_loadImportHistory` `_renderImportTab` `_undoImport` |
| `_drawPmDirectory` | 24720 | 26 | `_he` `_pmDirAdd` `_pmDirBarra` | `_loadSettings` `_renderPmDirectoryTab` |
| `_drawSpaceBox` | 21776 | 57 | `_fmtInt` `_fmtYears` `_he` | `_loadSpaceUsage` |
| `_eiPayload` | 34154 | 19 | — | `_eiSave` |
| `_eiSave` | 34179 | 24 | `_btnBusy` `_btnLabel` `_eiPayload` `_h` `addIncoming` `processMovement` `showToast` | `_emailSaveAll` `_renderEmailDrafts` |
| `_eiSkip` | 34174 | 4 | — | `_renderEmailDrafts` |
| `_eiSyncMode` | 34143 | 10 | — | `_renderEmailDrafts` |
| `_emailImportAMano` | 34021 | 4 | `closeModal` `openIncomingModal` | `runEmailImport` |
| `_emailImportBack` | 34026 | 5 | — | — |
| `_emailSaveAll` | 34206 | 16 | `_btnBusy` `_btnLabel` `_eiSave` `closeModal` `loadDataFromGoogle` `showToast` | — |
| `_emptyTrash` | 20897 | 54 | `_acWrite` `_btnBusy` `_btnReset` `_emptyTrashSeguir` `_h` `_humanErr` `_loadTrash` `_progEnd` `_progStart` `_rowLeaveAll` `_showConfirm` `_sysCacheDrop` `manageMaterial` `showToast` | `_paintTrash` |
| `_emptyTrashSeguir` | 20872 | 24 | `_acWrite` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progEnd` `_sysCacheDrop` `manageMaterial` `showToast` | `_emptyTrash` |
| `_enModoTarjeta` | 12496 | 3 | — | `_sincronizarTarjetas` `_sugColocar` `_wireTarjetas` |
| `_enTelefono` | 10350 | 1 | — | `_restoreTab` `showTab` |
| `_enterGatedScreen` | 37015 | 10 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_entradasDeLaEntrega` | 33013 | 8 | — | `_incRowHtml` `_ofrecerCorregirLaEntrada` `_verLaEntradaDeLaEntrega` |
| `_entryFromIncoming` | 33239 | 66 | `_updateMoveSubmitState` `nt` `openMoveModal` `showToast` `syncMatLineQty` `updateMatLineNameList` `updateMultiMatTotal` | `_todoDo` `saveIncomingItem` |
| `_entryTodoResolve` | 38059 | 7 | `_todoDrop` | `submitMultiEntry` `submitMultiExit` |
| `_entryUnitCost` | 17225 | 11 | `_packFactor` | `submitMultiEntry` |
| `_equisAncho` | 28085 | 10 | — | `_equisMedir` `_ponerEquis` |
| `_equisMedir` | 28102 | 6 | `_equisAncho` | `_vigilarVentanasQueSeAbren` `openMoveModal` `showTab` |
| `_equisTrasPintar` | 40196 | 3 | `_ponerEquis` | `_pintarAjustes` |
| `_eraDeLaMisma` | 8923 | 6 | — | `_mergedHidden` |
| `_errLogClave` | 24526 | 4 | — | `_errorLogFilasNuevas` |
| `_errLogFilaHtml` | 24572 | 10 | `_he` | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errLogFiltroActual` | 24512 | 4 | — | `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` |
| `_errLogPintarContador` | 24559 | 6 | — | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errorConocido` | 15939 | 9 | `_categoriaDesconocida` `_gemeloConfundible` `_mismoSitio` `_reservaImpide` `_shortStockFix` `_ubicacionDesconocida` | `_vacSubmit` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_errorLogFilasNuevas` | 24521 | 5 | `_errLogClave` | `_refrescarErrorLog` |
| `_errorLogMeterArriba` | 24534 | 22 | `_drawErrorLog` `_errLogFilaHtml` `_errLogFiltroActual` `_errLogPintarContador` | `_refrescarErrorLog` |
| `_escAbrir` | 35470 | 60 | `_escLatido` `_escMensajeNo` `_escPintar` `_escReset` `_escSePuede` `_showConfirm` | — |
| `_escAcciones` | 35308 | 21 | — | `_escPintar` |
| `_esCampoDeUbicacion` | 29155 | 11 | `_esSitioDeFuera` `_sugListaDe` | `_ponerUbicacion` `_prepararRanurasDeUbicacion` `_primeraUbicacionMala` `_sugArrancar` |
| `_escAttr` | 26264 | 4 | — | `_barraMarcados` `_boneyardMarca` `_celdaDeTarjeta` `_checkIncomingSuggest` `_coLogoBoxHtml` `_colHeadRowHtml` `_dqCard` `_drawImportHistory` `_impPintarTabla` `_incItemHtml` `_infoIc` `_levelsCell` `_locBloqueHuerfanas` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_packAsk` `_packsPanelAdd` `_paintTrash` `_personShow` `_preciosFiltrar` `_rdwBoton` `_renderCategoriesTab` `_renderCompanyTab` `_renderEmailDrafts` `_renderLocGroup` `_renderMatFiltro` `_renderMonitor` `_renderPermissionsTab` `_renderPricesTab` `_renderReportIssuePreview` `_renderUsersTable` `_reservasTiraHtml` `_syncTransferSrcRacks` `_trashDrop` `_userCellHtml` `_userInlineHtml` `_wizDibuja` `_wizDrawUsers` `addExitLocRowMat` `openMoveContents` `renderDocLinks` `renderMovements` `renderStock` `renderTransferLocPicker` `wizRender` |
| `_escCerrar` | 35654 | 12 | — | `_escHacer` |
| `_escDeLaImagen` | 35617 | 22 | `_escPintar` `_escPitar` `_escRecibir` | `_escFoto` |
| `_escFoto` | 35575 | 24 | `_escDeLaImagen` `_escPintar` | — |
| `_escHacer` | 35332 | 28 | `_escCerrar` `_prefillMoveModalMaterial` `openMoveModal` `openRackDrawer` | `_escPintar` |
| `_escLatido` | 35535 | 19 | `_escPintar` `_escPitar` `_escRecibir` | `_escAbrir` |
| `_escLeer` | 35249 | 20 | — | `_escRecibir` |
| `_escMensajeNo` | 35407 | 25 | — | `_escAbrir` |
| `_escPintar` | 35670 | 28 | `_escAcciones` `_escHacer` `_he` | `_escAbrir` `_escDeLaImagen` `_escFoto` `_escLatido` |
| `_escPintarBoton` | 35446 | 23 | `_escSePuede` | `applyRoleUI` |
| `_escPitar` | 35642 | 11 | — | `_escDeLaImagen` `_escLatido` |
| `_escRecibir` | 35280 | 19 | `_escLeer` | `_escDeLaImagen` `_escLatido` |
| `_escReset` | 35275 | 3 | — | `_escAbrir` |
| `_escSePuede` | 35368 | 38 | — | `_escAbrir` `_escPintarBoton` |
| `_esSitioDeFuera` | 29130 | 3 | — | `_esCampoDeUbicacion` |
| `_exitBloqueado` | 11688 | 16 | `_findLock` | `exitSelectedStock` |
| `_exitLiveNotice` | 17953 | 44 | `_he` `_normKey` `_qty` `_qtyText` `nt` | `_refreshOpenExitForm` |
| `_falloDeEntorno` | 27058 | 4 | — | `submitMultiEntry` |
| `_fetchPrivateFile` | 12314 | 13 | `_privLater` `_privPump` `extractDriveId` | `_privImgTag` `_privPump` `applyCompanyBranding` `openMediaPreview` |
| `_fijarMinTabla` | 9118 | 12 | `_anchoDeclarado` `_colCfg` | `renderColHead` `renderMovements` |
| `_filaFantasma` | 27123 | 12 | `_he` | `_marcarGuardando` |
| `_fillEditGapsFromHistory` | 41384 | 44 | `_clearEditGapMarks` `nt` | `openEditMovModal` |
| `_fillExitLinesFrom` | 11780 | 15 | `addExitMatLine` `autoFillExitMatRows` `nt` `updateMultiExitTotal` | `_moveTypeBarClick` `exitSelectedStock` |
| `_fillMovIds` | 21134 | 25 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_loadMovIdStatus` `_showConfirm` `_sysCacheDrop` `showToast` | `_paintMovIdStatus` |
| `_fillQtyFromAvail` | 15297 | 6 | — | `checkStock` |
| `_fillSharedFromData` | 17724 | 24 | — | `_applyIncomingSuggest` `_fillSharedFromHistory` |
| `_fillSharedFromHistory` | 17750 | 14 | `_fillSharedFromData` `nt` | `_applyIncomingSuggest` `_applyStockSuggest` `_clickStockMatchSuggest` `addMatLine` |
| `_filterMatList` | 25843 | 52 | `_he` `_matBarra` `_matContador` `_matFiltrados` `catBadge` | `_applyMatChangeLocally` `_loadMatList` `_loadSettings` `_matFiltroCampo` `_matFiltroNum` `_matFiltroOp` `_matFiltroQuitar` `_matFiltroReset` `_matFiltroTexto` `_matFiltroVal` `_renderMaterialsTab` |
| `_filterSettingsSidebar` | 19480 | 25 | `_settingsTabVisible` | `_basicPintar` `openSettingsModal` |
| `_filtrarAlEscribir` | 39202 | 13 | — | — |
| `_findLock` | 7915 | 1 | `_normKey` | `_candPulsado` `_exitBloqueado` `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_stockLocks` `openMoveContents` `openRackDrawer` `openReassignModal` `syncExitRackAvail` `validateTransferRows` |
| `_findSimilarMaterial` | 27859 | 41 | `_tokensDeNombre` `nt` | `triggerSimilarCheck` |
| `_firmaDeAjustes` | 19600 | 4 | — | `_pintarAjustes` `_refrescarAjustesAbiertos` |
| `_fitAppLogo` | 10115 | 16 | `_syncBrandWidth` | `applyCompanyBranding` |
| `_flashModalHeader` | 27013 | 5 | — | `_reabrirConLoEscrito` `closeIfOutside` |
| `_floatPlace` | 26345 | 18 | — | `_personFollow` `_personShow` `_tipPlace` |
| `_flotaEncima_` | 26848 | 6 | — | `_syncModalShield` |
| `_fmtInt` | 21765 | 1 | — | `_drawSpaceBox` |
| `_fmtMB` | 27511 | 1 | — | `_handlePhotoFiles` |
| `_fmtWhen` | 37848 | 9 | — | `_drawBackupBox` `_drawImportHistory` `_impCabecera` `_paintTrash` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_syncCfgBell` |
| `_fmtYears` | 21769 | 6 | — | `_drawSpaceBox` |
| `_focusMoveName` | 31701 | 13 | `_moveNameEl` | `_moveTypeBarClick` `openMoveModal` |
| `_fueraAplicar` | 18760 | 61 | `_ayudaDeNombres` `_syncMoveMatTotal` `nt` | — |
| `_fueraCat` | 18514 | 1 | — | `_fueraOrigenAuto` `_fueraSugerir` |
| `_fueraDelMaterial` | 18685 | 7 | `nt` | `_fueraOrigenAuto` |
| `_fueraNum` | 18520 | 3 | — | `_fueraSugerir` |
| `_fueraOlvidar` | 18506 | 4 | — | `setModalType` |
| `_fueraOrigenAuto` | 18698 | 46 | `_ayudaDeNombres` `_fueraCat` `_fueraDelMaterial` `_fueraSugerir` `_syncMoveMatTotal` `nt` | — |
| `_fueraPedir` | 18524 | 26 | `getOutstandingBySite` | `_fueraSugerir` |
| `_fueraSobrante` | 18637 | 20 | `nt` | — |
| `_fueraSugerir` | 18551 | 71 | `_ayudaDeNombres` `_fueraCat` `_fueraNum` `_fueraPedir` `_he` `_positionSuggestBox` `nt` | `_checkStockSuggest` `_fueraOrigenAuto` |
| `_gemeloConfundible` | 15691 | 55 | `_showConfirm` | `_errorConocido` |
| `_guardarPrecio` | 25216 | 48 | `_btnBusy` `_btnDone` `_h` `_preciosFiltrar` `_preciosPintarCuerpo` `_stripTags` `processMovement` `setMaterialPrice` `showToast` | `_preciosFiltrar` |
| `_guardarUsuario_` | 36929 | 67 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_isoDate` `_renderUsersTable` `_sysCachePut` `_userFormMsg` `addUser` `closeModal` `processMovement` `resetUserForm` `showToast` `updateUser` | `saveUser` |
| `_h` | 7801 | 1 | — | `_aiRemoveKey` `_aiSaveKey` `_alsoArrivedSave` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_dqApply` `_eiSave` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_matCall` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_rehacerReserva` `_renderPmDirectoryTab` `_reportClientError` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `toggleSelectedUsers` |
| `_handleNeedsSetup` | 9502 | 18 | `_he` `wizStart` | `loadDataFromGoogle` |
| `_handlePhotoFiles` | 27549 | 34 | `_addRejectedFileChip` `_compressImage` `_fmtMB` `_he` `_updateDocPhotoCount` `showToast` | `addDocGroup` |
| `_handleRackPhotoFileChange` | 31997 | 47 | `_compressImage` `_h` `_progEnd` `_progStart` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `uploadRackPhoto` | — |
| `_hasRejectedFiles` | 27535 | 4 | — | `_syncSaveDisabledForBadFiles` |
| `_hayEntregasAtadas` | 33027 | 7 | — | `_incRowHtml` |
| `_hayMasEscrituras` | 16267 | 3 | — | `_doDeleteMovementRow` `_marcarAplazable` `_refrescarAjustesAbiertos` |
| `_he` | 26259 | 4 | — | `_avisarUbicacion` `_barraMarcados` `_boneyardMarca` `_boneyardSync` `_btnBusy` `_buildStockDetailPanel` `_catOptions` `_checkExitMatSuggest` `_checkStockSuggest` `_colHeadRowHtml` `_dqCard` `_drawAiBox` `_drawBackupBox` `_drawDailyReport` `_drawErrorLog` `_drawImportHistory` `_drawPmDirectory` `_drawSpaceBox` `_errLogFilaHtml` `_escPintar` `_exitLiveNotice` `_filaFantasma` `_filterMatList` `_fueraSugerir` `_handleNeedsSetup` `_handlePhotoFiles` `_impCabecera` `_impPintarTabla` `_importSheetPickerHtml` `_incDupPreguntar` `_incItemHtml` `_incRowHtml` `_labelHtml` `_llenarFiltroDeEstado` `_loadMatList` `_loadUsersTable` `_locBloqueHuerfanas` `_locLabelHtml` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_openLabels` `_packAsk` `_packsPanelAdd` `_paintMoves` `_paintTrash` `_parseImportSheet` `_personShow` `_pintarAjustes` `_preciosFiltrar` `_preciosPintarCuerpo` `_privImgTag` `_proPitch` `_proToast` `_refrescarErrorLog` `_refreshPmDatalist` `_renderAttachExistingDocs` `_renderCategoriesTab` `_renderCfgDeck` `_renderEmailDrafts` `_renderLocGroup` `_renderMatFiltro` `_renderMonitor` `_renderPacksPanel` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSimilarGroups` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_renderUsersTable` `_reservasTiraHtml` `_roleBadge` `_rowModeBarHtml` `_runInvariants` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showPrompt` `_showSetupNudge` `_sugAbrir` `_syncCfgBell` `_syncCostLabel` `_syncPackNote` `_syncTransferSrcRacks` `_sysActRefHtml` `_sysCajaInicial` `_sysLoad` `_userCellHtml` `_userInlineHtml` `addDocGroup` `catBadge` `checkStock` `loadDataFromGoogle` `openIncomingModal` `openMediaPreview` `openMoveContents` `openRackDrawer` `openReassignModal` `renderActiveUsers` `renderDocLinks` `renderIncomingTable` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `runEmailImport` `showToast` `stockBadge` `wizFinish` `wizRender` |
| `_hideSplash` | 39153 | 12 | — | `loadDataFromGoogle` `setConnStatus` |
| `_hmAbrirTipos` | 10441 | 38 | `_hmCerrarTipos` `_hmEsc` `_hmNuevo` | — |
| `_hmBuscar` | 10657 | 47 | `_hmEsc` | — |
| `_hmCampana` | 10489 | 8 | — | — |
| `_hmCerrarTipos` | 10480 | 8 | — | `_hmAbrirTipos` |
| `_hmEsc` | 10408 | 5 | — | `_hmAbrirTipos` `_hmBuscar` `renderHome` |
| `_hmHoy` | 10498 | 17 | — | `renderHome` |
| `_hmNuevo` | 10419 | 4 | `openMoveModal` `showTab` | `_hmAbrirTipos` |
| `_hmQuienSoy` | 10626 | 27 | — | `renderHome` |
| `_hourLabel` | 21177 | 5 | — | `_drawDailyReport` |
| `_humanErr` | 16153 | 14 | `_stripTags` | `_acWrite` `_cfgCall` `_doUnlockMaterial` `_emptyTrash` `_emptyTrashSeguir` `_matCall` `_mergeFailed` `_rehacerReserva` `_restoreMovement` `_runDataCheck` `_vacDeshacerAhora` `_vacSubmit` `runEmailImport` `saveEditMov` |
| `_idDeDespliegue` | 37110 | 4 | — | `_startGoogleLogin` |
| `_impCabecera` | 22386 | 50 | `_fmtWhen` `_he` `_importSheetPickerHtml` | `_renderImportPreview` |
| `_impErroresDeFila` | 22322 | 11 | — | `_impFilaCon` |
| `_impEstado` | 22463 | 16 | `_impFilaCon` | `_commitImport` `_impPintarTabla` |
| `_impFilaCon` | 22336 | 18 | `_impErroresDeFila` `_qty` | `_impEstado` `_impPintarTabla` |
| `_importSheetPickerHtml` | 22264 | 12 | `_he` | `_impCabecera` `_parseImportSheet` |
| `_impPintarTabla` | 22480 | 143 | `_commitImport` `_escAttr` `_he` `_impEstado` `_impFilaCon` `_numMiles` | `_renderImportPreview` |
| `_incAplicarLocal` | 33351 | 48 | `_limpiarNombre` | `saveIncomingItem` |
| `_incCamposBuscables` | 32907 | 3 | — | `renderIncomingTable` |
| `_incDateLabel` | 33178 | 7 | — | `_incDupFilas` `_incItemHtml` `_incRowHtml` `_offerAlsoArrived` |
| `_incDiasEntre` | 33435 | 6 | — | `_incFechasCerca` |
| `_incDupCrearIgual` | 33578 | 7 | `closeModal` | — |
| `_incDupEditarLaQueExiste` | 33565 | 10 | `closeModal` `openIncomingModal` `showToast` | — |
| `_incDupFilas` | 33488 | 16 | `_incDateLabel` `_qtyText` | `_incDupPreguntar` |
| `_incDuplicados` | 33455 | 26 | `_incFechasCerca` `nt` | `saveIncomingItem` |
| `_incDupPreguntar` | 33505 | 57 | `_he` `_incDupFilas` `nt` | `saveIncomingItem` |
| `_incEntryWhere` | 34527 | 18 | `_incMatchesMove` | `showMorningPopup` |
| `_incFechasCerca` | 33448 | 4 | `_incDiasEntre` | `_incDuplicados` |
| `_incFirstDocUrl` | 33928 | 1 | — | `_incItemHtml` `_incRowHtml` `openIncomingModal` |
| `_incInWeek` | 34406 | 7 | `_weekBounds` | `_weekArrivals` |
| `_incIsOverdue` | 33199 | 4 | — | `_incRowHtml` `renderIncomingTable` |
| `_incItemHtml` | 33820 | 55 | `_escAttr` `_he` `_incDateLabel` `_incFirstDocUrl` `_incQtyText` `catBadge` | `renderIncomingWeekGrid` `showMorningPopup` |
| `_incMatchesMove` | 34512 | 14 | `_incOnDay` `nt` | `_alsoArrivedCandidates` `_incEntryWhere` |
| `_incomingDeleted` | 33994 | 8 | `_btnDone` `closeModal` `loadDataFromGoogle` `showToast` | `_doDeleteIncomingItem` |
| `_incOnDay` | 33192 | 6 | — | `_incMatchesMove` `_weekArrivals` `checkMorningPopup` `renderIncomingWeekGrid` `showMorningPopup` |
| `_incQtyText` | 33922 | 4 | — | `_checkIncomingSuggest` `_incItemHtml` |
| `_incRowHtml` | 33037 | 41 | `_entradasDeLaEntrega` `_hayEntregasAtadas` `_he` `_incDateLabel` `_incFirstDocUrl` `_incIsOverdue` `_isoDate` `_privImgTag` `catBadge` | `renderIncomingTable` |
| `_incSetCategory` | 33896 | 18 | — | `openIncomingModal` |
| `_incStillPending` | 34365 | 16 | — | `_alsoArrivedCandidates` `_checkIncomingSuggest` `_overdueThisWeek` `_thisWeeksDeliveries` `checkMorningPopup` |
| `_incSyncDateMode` | 33162 | 13 | — | `openIncomingModal` |
| `_infoIc` | 26272 | 3 | `_escAttr` | `_renderCompanyTab` `_renderPermissionsTab` `_renderSystemTab` `_statLabel` `_syncPackCostMath` |
| `_initialsFor` | 41066 | 8 | — | `_setAccountIdentity` |
| `_initModalShield` | 26967 | 8 | `_onShieldKeydown` `_shieldObserve` `_syncModalShield` | — |
| `_initMultiExitSection` | 17783 | 9 | `addExitMatLine` `toggleExitSameDestination` | `setModalType` |
| `_initMultiMatSection` | 17460 | 17 | `_h` `_pmDirPoner` `_refreshPmDatalist` `addMatLine` `getPmDirectory` `processMovement` `toggleEntrySameInfo` | `setModalType` |
| `_initMultiTransferSection` | 14449 | 10 | `addTransferRow` | `openMoveModal` `setModalType` |
| `_isBusyError` | 15428 | 4 | — | `_acWrite` `_busyRetry` `_cfgCall` `_doDeleteMovementRow` `_mergeFailed` `_tandaPaso` |
| `_isForeignError` | 7818 | 5 | — | `_reportClientError` |
| `_isGoneError` | 15441 | 4 | — | `_doDeleteMovementRow` |
| `_isoDate` | 34246 | 7 | — | `_checkIncomingSuggest` `_guardarUsuario_` `_incRowHtml` `_refreshMorningPopup` `_thisWeeksDeliveries` `_todayIso` `_weekBounds` `checkMorningPopup` `closeMorningPopup` `openIncomingModal` `openWeekSchedule` `renderIncomingTable` `renderIncomingWeekGrid` `submitReassign` |
| `_isPackUnit` | 16985 | 1 | — | `_packFactor` `_syncPackNote` |
| `_itemsBy` | 38299 | 11 | — | `_cfgCall` `_cfgPickBarra` `_locBarra` `_pmDirDelete` |
| `_labelHtml` | 35092 | 41 | `_he` `_labelQr` `_labelValClass` `_qtyText` | `_labelsPrint` `_labelsRedraw` |
| `_labelKey` | 8973 | 1 | — | `_colLabel` `finishColEdit` |
| `_labelQr` | 35073 | 8 | `_labelQrTexto` `qrSvg` | `_labelHtml` |
| `_labelQrTexto` | 35060 | 8 | — | `_labelQr` |
| `_labelsAll` | 35951 | 6 | `_labelsRedraw` | — |
| `_labelsChosen` | 35827 | 43 | — | `_labelsPrint` `_labelsRedraw` |
| `_labelsClose` | 35990 | 6 | `_labelsDone` | `_labelsPrint` |
| `_labelsDone` | 35999 | 6 | — | `_labelsClose` `_openLabels` |
| `_labelsFromEntry` | 34584 | 49 | — | `submitMultiEntry` |
| `_labelsFromMovements` | 13414 | 22 | — | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_labelsPintarPapel` | 35963 | 10 | — | `_openLabels` |
| `_labelsPrint` | 35974 | 15 | `_labelHtml` `_labelsChosen` `_labelsClose` `showToast` | — |
| `_labelsRedraw` | 35871 | 79 | `_labelHtml` `_labelsChosen` | `_labelsAll` `_openLabels` |
| `_labelValClass` | 35082 | 7 | — | `_labelHtml` |
| `_leerBase64Crudo` | 9407 | 8 | — | `getBase64` |
| `_letterSort` | 29621 | 7 | — | `renderWarehouseMap` |
| `_levelsCell` | 11926 | 28 | `_escAttr` `_levelsOf` `_lvReasons` | `renderStock` |
| `_levelsOf` | 11895 | 7 | — | `_levelsCell` |
| `_limpiarAvisoAjustes` | 22879 | 4 | — | `switchSettingsTab` |
| `_limpiarFicheroImport` | 22192 | 11 | — | `_onImportFileChange` `_renderImportTab` |
| `_limpiarGuardando` | 27159 | 6 | `dismissToast` | `_marcarGuardando` `_vacDeshacerAhora` `_vacSubmit` `submitMultiEntry` |
| `_limpiarNombre` | 8018 | 4 | — | `_incAplicarLocal` `saveIncomingItem` |
| `_lineaVersion` | 41178 | 5 | — | `_pintarVersionAjustes` `_setAccountIdentity` |
| `_liveStockSelection` | 11798 | 3 | `_selectedStockRows` | `_moveTypeBarClick` |
| `_llenarFiltroDeEstado` | 11075 | 10 | `_he` | — |
| `_loadAiStatus` | 21647 | 5 | `_drawAiBox` `_h` `_sysLoad` `getAiStatus` `processMovement` | `_aiRemoveKey` `_aiSaveKey` `_aiShowForm` `_renderSystemTab` |
| `_loadBackupStatus` | 21925 | 5 | `_drawBackupBox` `_h` `_sysLoad` `getBackupStatus` `processMovement` | `_backupNow` `_renderSystemTab` `_toggleBackup` |
| `_loadCache` | 37625 | 14 | `_cacheDuenyo` | `loadDataFromGoogle` |
| `_loadDailyReport` | 21183 | 5 | `_drawDailyReport` `_h` `_sysLoad` `getDailyReportSettings` `processMovement` | `_renderSystemTab` `_saveDailyReport` |
| `_loadDismissed` | 28207 | 4 | — | `_dismissCfgAdd` `_recomputeCfgDeck` |
| `_loadImportHistory` | 22722 | 7 | `_drawImportHistory` `_h` `listImports` `processMovement` | `_drawImportHistory` |
| `_loadMatList` | 25563 | 17 | `_filterMatList` `_h` `_he` `listMaterials` `processMovement` | `_refrescarAjustesAbiertos` `_renderMaterialsTab` |
| `_loadMoreMovements` | 13249 | 6 | `_repintarSinSaltar` `renderMovements` | `renderMovements` |
| `_loadMoves` | 20742 | 6 | `_h` `_paintMoves` `_sysLoad` `manageMaterial` `processMovement` | `_renderSystemTab` |
| `_loadMovIdStatus` | 21102 | 16 | `_h` `_paintMovIdStatus` `_sysCacheGet` `_sysCachePut` `processMovement` | `_fillMovIds` `_renderSystemTab` |
| `_loadOlderHistoryClicked` | 13149 | 35 | `_btnBusy` `_h` `_repintarSinSaltar` `_rotuloHistorico` `_stripTags` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_buscarTambienEnElArchivo` |
| `_loadSettings` | 19686 | 79 | `_drawErrorLog` `_drawPmDirectory` `_errLogFiltroActual` `_filterMatList` `_h` `_pmDirPoner` `_redrawSettingsWhenFree` `_refreshPmDatalist` `_renderSettingsTab` `_settingMsg` `getErrorLog` `getPmDirectory` `getSettings` `listMaterials` `processMovement` | `_locMarkDirty` `_refrescarAjustesAbiertos` `openSettingsModal` |
| `_loadSimDismissed` | 24253 | 4 | — | `_dismissSimGroup` `_renderSimilarGroups` |
| `_loadSpaceUsage` | 21756 | 8 | `_drawSpaceBox` `_h` `_sysLoad` `getSpaceUsage` `processMovement` | `_renderSystemTab` |
| `_loadTrash` | 20705 | 19 | `_h` `_paintTrash` `_sysCacheGet` `_sysCachePut` `manageMaterial` `processMovement` | `_emptyTrash` `_emptyTrashSeguir` `_renderSystemTab` `_restoreMovement` `_trashDrop` |
| `_loadUsersTable` | 36470 | 20 | `_h` `_he` `_renderUsersTable` `_sysCacheGet` `_sysCachePut` `getUsers` `processMovement` | `openUsersModal` |
| `_locacionesHuerfanas` | 23547 | 21 | `_normKey` | `_locAdoptarTodas` `_locBloqueHuerfanas` `renderWarehouseMap` |
| `_locAdoptar` | 23764 | 1 | `_locAdoptarVarias` | `_locBloqueHuerfanas` |
| `_locAdoptarTodas` | 23765 | 1 | `_locAdoptarVarias` `_locacionesHuerfanas` | `_locBloqueHuerfanas` |
| `_locAdoptarVarias` | 23767 | 20 | `_locBloqueHuerfanas` `_locCreate` | `_locAdoptar` `_locAdoptarTodas` |
| `_locBarra` | 23950 | 112 | `_barraMarcados` `_btnBusy` `_h` `_itemsBy` `_locDelete` `_locEntrada` `_locLabelsPrint` `_locMarcadas` `_locMoverA` `_locUsage` `_locWhyKept` `_mergeFailed` `_redrawLocGroups` `_rowLeaveAll` `_showConfirm` `_trasMoverLoc` `loadDataFromGoogle` `mergeLocations` `processMovement` `refreshDropdowns` | `_wireLocMerge` |
| `_locBloqueHuerfanas` | 23720 | 38 | `_escAttr` `_he` `_locAdoptar` `_locAdoptarTodas` `_locacionesHuerfanas` `_normKey` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locCreate` | 23788 | 57 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `showToast` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locDelete` | 23680 | 17 | `_locEntrada` `_locUsage` `_locWhyKept` `showToast` | `_locBarra` |
| `_locDeleteGroup` | 23863 | 20 | `_locMarkDirty` `_redrawLocGroups` `_showConfirm` | `_renderLocGroup` |
| `_locEntrada` | 23925 | 5 | — | `_locBarra` `_locDelete` `_locMoverA` |
| `_lockById` | 32221 | 5 | — | `_doUnlockMaterial` `unlockMaterialConfirm` |
| `_lockLines` | 11109 | 10 | — | `renderStock` |
| `_locLabelHtml` | 35191 | 10 | `_he` `_locLabelQrTexto` `qrSvg` | `_locSheetHtml` |
| `_locLabelQrTexto` | 35183 | 7 | — | `_locLabelHtml` |
| `_locLabelsPrint` | 35702 | 33 | `_locSheetHtml` `_showConfirm` `showToast` | `_locBarra` |
| `_locMarcadas` | 23920 | 4 | — | `_locBarra` |
| `_locMarkDirty` | 24135 | 60 | `_btnBusy` `_btnLabel` `_h` `_loadSettings` `processMovement` `refreshDropdowns` `renderAll` `saveLocationLayout` `showToast` | `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_trasMoverLoc` `_wireLocDnD` |
| `_locMoverA` | 24066 | 6 | `_locEntrada` | `_locBarra` |
| `_locRenameGroup` | 23846 | 16 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `_showPrompt` | `_renderLocGroup` |
| `_locSheetHtml` | 35208 | 10 | `_locLabelHtml` | `_locLabelsPrint` |
| `_locShowNew` | 23698 | 12 | — | `_renderLocationsTab` |
| `_locSortGroup` | 23884 | 14 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` | `_renderLocGroup` |
| `_locTypesInOrder` | 23445 | 12 | — | `_locCreate` `_locRenameGroup` `_locSortGroup` `_redrawLocGroups` |
| `_locUsage` | 23569 | 27 | — | `_locBarra` `_locDelete` `_redrawLocGroups` |
| `_locWhyKept` | 23600 | 8 | — | `_locBarra` `_locDelete` `_renderLocGroup` |
| `_lvReasons` | 11913 | 12 | `nt` | `_levelsCell` |
| `_marcarAplazable` | 16296 | 10 | `_hayMasEscrituras` | `_acWrite` `_doDeleteMovementRow` |
| `_marcarGuardando` | 27145 | 10 | `_filaFantasma` `_limpiarGuardando` `showToast` | `_cerrarYSeguir` `_vacDeshacerAhora` `_vacSubmit` |
| `_marcarSitioDeFuera` | 29140 | 14 | `_quitarAvisoUbic` `_sugApuntarA` | `setModalType` |
| `_markArrivedFromPopup` | 36283 | 26 | `_syncEntryOffer` `openIncomingModal` `showTab` `showToast` | — |
| `_matBarra` | 25914 | 154 | `_barraMarcados` `_btnBusy` `_matCall` `_matCatDe` `_matMarcados` `_showConfirm` `_showPrompt` `showToast` | `_filterMatList` |
| `_matCall` | 26096 | 24 | `_acWrite` `_applyMatChangeLocally` `_h` `_humanErr` `_matItemEls` `_matSetBusy` `_rowLeaveAll` `_settingMsg` `loadDataFromGoogle` `manageMaterial` | `_matBarra` |
| `_matCampos` | 25631 | 18 | — | `_matFiltroCampo` `_matPasa` `_matValoresDe` `_renderMatFiltro` |
| `_matCatDe` | 25904 | 9 | — | `_matBarra` |
| `_matContador` | 25753 | 6 | `_matFiltrados` | `_filterMatList` `_matFiltroNum` `_matFiltroTexto` `_renderMatFiltro` |
| `_materialesParecidos` | 17512 | 37 | `nt` | `_checkExitMatSuggest` `_checkStockSuggest` `_stockMatchesFor` |
| `_matFiltrados` | 25713 | 8 | `_matPasa` | `_filterMatList` `_matContador` |
| `_matFiltroAdd` | 25722 | 4 | `_renderMatFiltro` | `_renderMatFiltro` |
| `_matFiltroCampo` | 25735 | 7 | `_filterMatList` `_matCampos` `_renderMatFiltro` | `_renderMatFiltro` |
| `_matFiltroNum` | 25744 | 1 | `_filterMatList` `_matContador` | `_renderMatFiltro` |
| `_matFiltroOp` | 25742 | 1 | `_filterMatList` `_renderMatFiltro` | `_renderMatFiltro` |
| `_matFiltroQuitar` | 25726 | 1 | `_filterMatList` `_renderMatFiltro` | `_renderMatFiltro` |
| `_matFiltroReset` | 25727 | 1 | `_filterMatList` `_renderMatFiltro` | `_renderMatFiltro` |
| `_matFiltroTexto` | 25743 | 1 | `_filterMatList` `_matContador` | `_renderMatFiltro` |
| `_matFiltroToggle` | 25728 | 6 | `_renderMatFiltro` | `_renderMatFiltro` `_renderMaterialsTab` |
| `_matFiltroVal` | 25745 | 7 | `_filterMatList` `_renderMatFiltro` | `_renderMatFiltro` |
| `_matItemEls` | 26164 | 12 | — | `_matCall` |
| `_matLineTpl` | 17237 | 104 | `_canSeeCosts` `_catHelperHtml` `_checkIncomingSuggest` `_checkPriceChange` `_costLabelFor` `_matLineUnitOpts` `_syncCostLabel` `_syncCostZeroHint` `_syncPackCostMath` `addLocRowMat` `removeMatLine` `updateMatLineNameList` | `addMatLine` |
| `_matLineUnitOpts` | 16955 | 10 | — | `_matLineTpl` |
| `_matMarcados` | 25896 | 5 | — | `_matBarra` |
| `_matPasa` | 25670 | 42 | `_matCampos` | `_matFiltrados` `_matValoresDe` |
| `_matSetBusy` | 26135 | 22 | `_settingMsg` | `_matCall` |
| `_matValoresDe` | 25653 | 14 | `_matCampos` `_matPasa` | `_renderMatFiltro` |
| `_maybeOfferCfgAdd` | 28124 | 26 | `_anclaDeCampo` `_cfgAddInline` `_cfgKnownValues` `_clearCfgHint` `_clearTypedCfgValue` `_noteTypedCfgValue` | — |
| `_mdyToIso` | 34267 | 4 | — | `buildDocMap` |
| `_mediaPreviewDownload` | 31969 | 9 | — | — |
| `_mediaPreviewOpenTab` | 31965 | 3 | — | — |
| `_medirBarras` | 37797 | 5 | — | `_barraArriba` |
| `_mergedHidden` | 8897 | 22 | `_eraDeLaMisma` | `_colHidden` |
| `_mergeFailed` | 16118 | 9 | `_btnLabel` `_humanErr` `_isBusyError` `showToast` | `_catBarra` `_cfgPickBarra` `_locBarra` `_wireSimilarGroups` |
| `_mesesDesde` | 41447 | 7 | — | `_avisoDeAntiguedad` |
| `_migratedHidden` | 8933 | 12 | `_colCfg` | `_colHidden` |
| `_mismoSitio` | 15965 | 6 | `_stripTags` `showToast` | `_errorConocido` |
| `_mismoValor` | 20188 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_monItemHtml` | 32538 | 20 | `_escAttr` `_he` | `_monSectionHtml` `_renderMonitor` |
| `_monMarcarEstados` | 32795 | 18 | — | `_monPintarResumen` |
| `_monPintarResumen` | 32734 | 38 | `_alertasDeStock` `_monMarcarEstados` `_qty` | `_monToggleItem` `_renderMonitor` |
| `_monSectionHtml` | 32559 | 5 | `_monItemHtml` `catBadge` | `_renderMonitor` |
| `_monToggleCat` | 32605 | 5 | `_renderMonitor` | — |
| `_monToggleItem` | 32613 | 30 | `_escAttr` `_he` `_monPintarResumen` `nt` | — |
| `_mostrarInvitar` | 36883 | 4 | — | `editUser` `resetUserForm` |
| `_mountRowMode` | 8484 | 1 | `_applyRowMode` | — |
| `_movCanAct` | 13295 | 4 | — | `_updateMovActionBar` `renderMovements` |
| `_moveFormProblem` | 8215 | 149 | `_moveSectionVisible` `_qty` `_readAdjust` | `_updateMoveSubmitState` |
| `_moveModalHasData` | 27224 | 12 | — | `closeMoveModalGuarded` |
| `_moveNameEl` | 31684 | 17 | — | `_focusMoveName` |
| `_moveSectionVisible` | 8210 | 4 | — | `_moveFormProblem` |
| `_moveTypeBarClick` | 31715 | 33 | `_applyMoveMaterial` `_countMoveMaterialLines` `_fillExitLinesFrom` `_focusMoveName` `_liveStockSelection` `_prefillMoveModalMaterial` `_readMoveMaterial` `setModalType` `showToast` | — |
| `_movPorClave` | 13718 | 15 | `_movsTodos` | `_doDeleteMovementRow` `deleteMovementRow` `openEditMovModal` |
| `_movRowEl` | 38312 | 10 | — | `_doDeleteMovementRow` |
| `_movRowIndexAt` | 20441 | 1 | — | `_spotMovementRows` |
| `_movsMasNuevoPrimero` | 12422 | 23 | — | `renderMovements` |
| `_movsTodos` | 13703 | 3 | — | `_movPorClave` `_selectedMovements` `exportMovementsCSV` `renderMovements` |
| `_normKey` | 8027 | 11 | — | `_boneyardDe` `_buscarGemelo` `_checkPriceChange` `_exitLiveNotice` `_findLock` `_locBloqueHuerfanas` `_locacionesHuerfanas` `_preciosDeLaCategoria` `_readAdjust` `_rebuildLocksIndex` `_refreshOpenRackDrawer` `_renderPricesTab` `_reservaImpide` `_reservasActivas` `_reservasDeEstante` `_shortStockFix` `_soleRackFor` `_vacClave` `_vacDestinos` `_vacSubmit` `autoFillExitMatRows` `autoFillExitRows` `checkStock` `openReassignModal` `renderStats` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiExit` `syncExitRackAvail` `validateExitRows` `validateTransferRows` |
| `_noteTypedCfgValue` | 28161 | 13 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_nudgeMissing` | 10026 | 7 | — | `_nudgeSetUpNow` `_nudgeSettingsClosed` `_showSetupNudge` |
| `_nudgeQuietFor` | 10037 | 7 | — | `_dismissNudge` `_nudgeSettingsClosed` |
| `_nudgeSettingsClosed` | 10079 | 16 | `_nudgeMissing` `_nudgeQuietFor` `_nudgeStep` `_showSetupNudge` | `closeModal` |
| `_nudgeSetUpNow` | 10072 | 6 | `_nudgeMissing` `openSettingsModal` | `_showSetupNudge` |
| `_nudgeStep` | 10034 | 3 | — | `_nudgeSettingsClosed` |
| `_numMiles` | 22627 | 3 | — | `_commitImport` `_impPintarTabla` |
| `_nvAlArrancar` | 40993 | 13 | `_nvGuardar` `_nvPintarPunto` `_nvVista` `abrirNovedades` | `loadDataFromGoogle` |
| `_nvEnlace` | 40811 | 3 | — | `_nvPintar` |
| `_nvEsDeFabrica` | 40828 | 4 | — | `_nvPintar` |
| `_nvFila` | 40833 | 12 | — | `_nvPintar` |
| `_nvGuardar` | 40786 | 3 | — | `_nvAlArrancar` `abrirNovedades` |
| `_nvHayNovedad` | 40793 | 4 | `_nvVista` | `_nvPintarPunto` |
| `_nvPintar` | 40846 | 116 | `_nvEnlace` `_nvEsDeFabrica` `_nvFila` `cerrarNovedades` | `abrirNovedades` |
| `_nvPintarPunto` | 40798 | 7 | `_nvHayNovedad` | `_nvAlArrancar` `abrirNovedades` `cerrarNovedades` |
| `_nvVista` | 40783 | 3 | — | `_nvAlArrancar` `_nvHayNovedad` |
| `_offerAlsoArrived` | 36055 | 33 | `_alsoArrivedCandidates` `_escAttr` `_he` `_incDateLabel` `_qtyText` | `submitMultiEntry` |
| `_offerSetupIfUnconfigured` | 9487 | 11 | `getSetupState` `wizStart` | `loadDataFromGoogle` |
| `_ofrecerCorregirLaEntrada` | 20217 | 69 | `_entradasDeLaEntrega` `_mismoValor` `_propagarALaEntrada` `_showConfirm` `_valorLegible` `showToast` | `saveIncomingItem` |
| `_onImportFileChange` | 22204 | 30 | `_limpiarFicheroImport` `_parseImportSheet` `_proPitch` `_readFileAsBase64` | `_renderImportTab` |
| `_onIncFileChange` | 33929 | 14 | `_escAttr` `_he` | — |
| `_onReportIssuePhotos` | 10765 | 12 | `_renderReportIssuePreview` `getBase64` `showToast` | — |
| `_onShieldKeydown` | 26956 | 10 | `_topOpenOverlay` | `_initModalShield` |
| `_openLabels` | 35736 | 88 | `_he` `_labelsDone` `_labelsPintarPapel` `_labelsRedraw` `_qtyText` | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_openSystemActivity` | 20106 | 9 | `openSettingsModal` `showToast` | `_paintDeck` |
| `_ordenarCatalogos` | 8072 | 10 | — | `_applyData` |
| `_origProjDeducido` | 16447 | 16 | — | — |
| `_origProjMostrar` | 14680 | 23 | `_sugApuntarA` | `_boneyardSync` `setModalType` |
| `_overdueThisWeek` | 34454 | 9 | `_incStillPending` `_weekBounds` | `openWeekSchedule` `showMorningPopup` |
| `_ownsLabelKey` | 8974 | 3 | — | `finishColEdit` `resetColEdit` |
| `_packAsk` | 17078 | 63 | `_escAttr` `_he` `_packSave` | `_syncPackNote` |
| `_packFactor` | 16993 | 13 | `_isPackUnit` `_packKeyJs` | `_entryUnitCost` `_packsPanelAdd` `_syncCostLabel` `_syncPackCostMath` `_syncPackNote` |
| `_packKeyJs` | 16987 | 3 | — | `_packFactor` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` |
| `_packSave` | 17142 | 32 | `_h` `_packKeyJs` `_syncCostLabel` `processMovement` `saveMaterialPack` | `_packAsk` |
| `_packsPanelAdd` | 25403 | 95 | `_btnBusy` `_btnReset` `_escAttr` `_h` `_he` `_packFactor` `_packKeyJs` `_renderPacksPanel` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelDelete` | 25529 | 26 | `_btnBusy` `_btnDone` `_h` `_packKeyJs` `_renderPacksPanel` `_showConfirm` `deleteMaterialPack` `processMovement` | `_renderPacksPanel` |
| `_packsPanelEdit` | 25499 | 29 | `_h` `_packKeyJs` `_renderPacksPanel` `_showPrompt` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelRows` | 25298 | 19 | — | `_renderPacksPanel` |
| `_paintDeck` | 28346 | 143 | `_cfgAddAll` `_cfgCardAction` `_dismissSysCard` `_openSystemActivity` `_todoDo` `_todoDrop` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_paintMoves` | 20749 | 23 | `_he` `_vacDeshacer` | `_loadMoves` `_vacDeshacerAhora` |
| `_paintMovIdStatus` | 21119 | 14 | `_fillMovIds` | `_loadMovIdStatus` |
| `_paintTrash` | 20773 | 95 | `_emptyTrash` `_escAttr` `_fmtWhen` `_he` `_restoreMovement` `_userInlineHtml` | `_loadTrash` `_trashDrop` |
| `_parseDocLinksList` | 27242 | 12 | — | `openAttachModal` |
| `_parseImportSheet` | 22235 | 25 | `_h` `_he` `_importSheetPickerHtml` `_renderImportPreview` `_wireImportSheetPicker` `parseImportFile` `processMovement` | `_onImportFileChange` `_wireImportSheetPicker` |
| `_personFollow` | 26551 | 8 | `_floatPlace` `_personHide` | — |
| `_personHide` | 26534 | 5 | — | `_personFollow` `_personSoftHide` |
| `_personLabel` | 9312 | 3 | `_personName` | `renderProjectView` |
| `_personName` | 9304 | 5 | — | `_personLabel` `_personShow` `_userCellHtml` `_userInlineHtml` |
| `_personNode` | 26467 | 12 | `_personSoftHide` | `_personShow` |
| `_personShow` | 26480 | 46 | `_escAttr` `_floatPlace` `_he` `_personName` `_personNode` | — |
| `_personSoftHide` | 26529 | 4 | `_personHide` | `_personNode` |
| `_pickFileForAI` | 36332 | 14 | — | `aiExtractFromIncoming` `aiExtractFromModal` |
| `_pintarAjustes` | 22930 | 85 | `_basicApagarAjuste` `_cfgAdd` `_cfgPickWire` `_equisTrasPintar` `_firmaDeAjustes` `_he` `_renderCategoriesTab` `_renderCompanyTab` `_renderErrorLogTab` `_renderImportTab` `_renderLocationsTab` `_renderMaterialsTab` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSimilarGroups` `_renderSystemTab` `_syncSettingsTabButtons` `_wireSimilarGroups` | `_renderSettingsTab` |
| `_pintarGuardado` | 10925 | 17 | `renderMovements` | `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_pintarSiCambia` | 13235 | 6 | — | `openRackDrawer` `renderMovements` `renderWarehouseMap` |
| `_pintarVersionAjustes` | 41184 | 4 | `_lineaVersion` | `_setAccountIdentity` `openSettingsModal` |
| `_plegarCamposSinUso` | 15057 | 37 | `_camposMas` `_camposSinUso` | `_abrirCamposMas` `setModalType` |
| `_plegarConfundibles` | 15641 | 5 | — | `_buscarGemelo` |
| `_pmDirAdd` | 24773 | 13 | `_h` `_renderPmDirectoryTab` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_drawPmDirectory` |
| `_pmDirBarra` | 24753 | 19 | `_barraMarcados` `_pmDirDelete` `_pmDirMarcados` | `_drawPmDirectory` |
| `_pmDirDelete` | 24794 | 41 | `_h` `_itemsBy` `_renderPmDirectoryTab` `_rowLeaveAll` `_showConfirm` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_pmDirBarra` |
| `_pmDirMarcados` | 24747 | 5 | — | `_pmDirBarra` |
| `_pmDirPoner` | 24695 | 3 | — | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` |
| `_ponerEquis` | 40001 | 49 | `_equisAncho` | `_equisTrasPintar` `applyRoleUI` |
| `_ponerUbicacion` | 15876 | 22 | `_esCampoDeUbicacion` `showToast` | `_ubicacionDesconocida` |
| `_porUnidadDeMedida` | 11348 | 11 | — | `renderStats` |
| `_positionSuggestBox` | 18830 | 14 | — | `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_fueraSugerir` |
| `_precioCambio` | 25204 | 11 | — | `_preciosFiltrar` |
| `_preciosCambiarCat` | 25071 | 4 | `_preciosPintarCuerpo` | `_renderPricesTab` |
| `_preciosDeLaCategoria` | 25079 | 28 | `_normKey` | `_preciosFiltrar` `_preciosPintarCuerpo` |
| `_preciosFiltrar` | 25150 | 48 | `_escAttr` `_guardarPrecio` `_he` `_precioCambio` `_preciosDeLaCategoria` | `_guardarPrecio` `_preciosPintarCuerpo` |
| `_preciosPintarCuerpo` | 25108 | 41 | `_he` `_preciosDeLaCategoria` `_preciosFiltrar` | `_guardarPrecio` `_preciosCambiarCat` `_renderPricesTab` |
| `_prefillMoveModalMaterial` | 31749 | 53 | `_syncAdjustCount` `addTransferRow` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `updateExitMatNameList` `validateTransferRows` | `_escHacer` `_moveTypeBarClick` `_rdwMoveFromDrawer` |
| `_prepararRanurasDeUbicacion` | 29224 | 10 | `_esCampoDeUbicacion` `_ranuraDeUbicacion` | `_sugArrancar` |
| `_primeraUbicacionMala` | 15566 | 11 | `_esCampoDeUbicacion` `_ubicacionNoExiste` | `submitMultiEntry` |
| `_primerGemelo` | 15674 | 16 | `_buscarGemelo` | `submitMultiEntry` |
| `_privDeliver` | 12304 | 9 | `_privLater` | `_privPump` |
| `_privImgTag` | 12339 | 13 | `_fetchPrivateFile` `_he` | `_incRowHtml` `_renderAttachExistingDocs` `openIncomingModal` `renderDocLinks` `renderStock` |
| `_privLater` | 12253 | 1 | — | `_fetchPrivateFile` `_privDeliver` |
| `_privPump` | 12255 | 48 | `_fetchPrivateFile` `_privDeliver` `getPrivateFileData` `getPrivateFileThumbnail` | `_fetchPrivateFile` |
| `_progEnd` | 38746 | 8 | `_progFinish` | `_commitImport` `_emptyTrash` `_emptyTrashSeguir` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_tandaPaso` `_undoImport` |
| `_progFinBorrado` | 38669 | 6 | — | `_borrarEnTanda` `_progStart` |
| `_progFinDesactivados` | 38689 | 6 | — | `toggleSelectedUsers` |
| `_progFinish` | 38843 | 27 | `_progPararQuitar` | `_progEnd` `_progStep` `_tandaPaso` |
| `_progFinListas` | 38683 | 5 | — | `_cfgAddAll` `_cfgCardAction` |
| `_progFinLlegadas` | 38703 | 6 | — | `_alsoArrivedSave` |
| `_progFinReactivados` | 38696 | 6 | — | `toggleSelectedUsers` |
| `_progFinRestaurado` | 38676 | 6 | — | `_restoreMovement` |
| `_progHide` | 38757 | 11 | `_progPararQuitar` | — |
| `_progPaint` | 38829 | 13 | — | `_progStart` `_progStep` `_progStepN` |
| `_progPararOfrecer` | 38805 | 15 | — | `_borrarEnTanda` |
| `_progPararQuitar` | 38821 | 7 | — | `_progFinish` `_progHide` `_tandaPaso` |
| `_progStart` | 38718 | 16 | `_progFinBorrado` `_progPaint` | `_alsoArrivedSave` `_borrarEnTanda` `_cfgAddAll` `_cfgCardAction` `_commitImport` `_emptyTrash` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_restoreMovement` `_undoImport` `deleteMovementRow` `deleteSelectedMovements` `toggleSelectedUsers` |
| `_progStep` | 38769 | 6 | `_progFinish` `_progPaint` | `_acWrite` `_cfgAddAll` `_cfgCardAction` `_doDeleteMovementRow` |
| `_progStepN` | 38782 | 5 | `_progPaint` | `_tandaPaso` |
| `_promptCancel` | 41323 | 4 | — | `_promptOk` |
| `_promptOk` | 41314 | 8 | `_promptCancel` | — |
| `_propagarALaEntrada` | 20298 | 30 | `_aplicarStockDelServidor` `_h` `_stripTags` `_terminarPropagacion` `modifyMovement` `processMovement` `showToast` | `_ofrecerCorregirLaEntrada` |
| `_proPitch` | 39789 | 37 | `_he` `_proToast` `_proUrl` | `_basicApagarZona` `_basicCandado` `_basicPestanaFuera` `_onImportFileChange` `openLockModal` |
| `_proToast` | 39926 | 50 | `_he` `_proToastContar` `_proToastIrse` `_proUrl` | `_proPitch` |
| `_proToastContar` | 39921 | 4 | `_proToastIrse` | `_proToast` |
| `_proToastIrse` | 39914 | 6 | — | `_proToast` `_proToastContar` |
| `_proUrl` | 39851 | 3 | — | `_proPitch` `_proToast` |
| `_puedeAbrirAjustes` | 8133 | 4 | — | `abrirAjustesEn` `applyRoleUI` `renderWarehouseMap` |
| `_pulseFail` | 41819 | 3 | `setConnStatus` | `_pulseOnce` |
| `_pulseInterval` | 41733 | 4 | — | `_pulseSchedule` |
| `_pulseOk` | 41776 | 39 | `loadDataFromGoogle` `renderActiveUsers` `setConnStatus` | `_pulseOnce` |
| `_pulseOnce` | 41738 | 35 | `_pulseFail` `_pulseOk` `heartbeat` `pulse` | `_pulseSchedule` |
| `_pulseSchedule` | 41838 | 8 | `_pulseInterval` `_pulseOnce` `pulse` | — |
| `_qty` | 34298 | 4 | — | `_exitLiveNotice` `_impFilaCon` `_monPintarResumen` `_moveFormProblem` `_shortStockFix` `_vacElegidas` `addTransferRowFromChip` `saveMonitorSettings` `submitMultiEntry` `submitMultiExit` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` `validateExitRows` `validateTransferRows` |
| `_qtyText` | 34308 | 4 | — | `_exitLiveNotice` `_incDupFilas` `_labelHtml` `_offerAlsoArrived` `_openLabels` `_renderTodoDeck` `_reservasTiraHtml` `_syncCfgBell` `syncExitMatTotal` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` |
| `_quienGuardar` | 40068 | 25 | `_setAccountIdentity` `closeModal` `saveBasicIdentity` `showToast` | — |
| `_quienPreguntar` | 40059 | 4 | — | `_applyData` |
| `_quienSaltar` | 40064 | 3 | `closeModal` | — |
| `_quitarAvisoUbic` | 29235 | 4 | `_ranuraDeUbicacion` | `_avisarUbicacion` `_avisarUbicacionAlParar` `_marcarSitioDeFuera` |
| `_quitarFotoDeEstante` | 32056 | 34 | `_h` `_progEnd` `_progStart` `_showConfirm` `_stripTags` `deleteRackPhoto` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `_quitarMovimientosPorId` | 13683 | 9 | `renderAll` | `_tandaPaso` |
| `_ranuraDeUbicacion` | 29206 | 13 | `_anclaDeAviso` | `_avisarUbicacion` `_prepararRanurasDeUbicacion` `_quitarAvisoUbic` `_sugArrancar` |
| `_raSyncDesde` | 31369 | 29 | — | `openReassignModal` |
| `_rdwBoton` | 30120 | 12 | `_escAttr` | `openRackDrawer` |
| `_rdwMoveFromDrawer` | 31494 | 23 | `_findLock` `_prefillMoveModalMaterial` `_resvImpideDialogo` `_syncMoveTypeBarForRdw` `closeRackDrawer` `openMoveModal` | — |
| `_rdwReassignFromDrawer` | 30398 | 13 | `_findLock` `_resvImpideDialogo` `closeRackDrawer` `openReassignModal` | — |
| `_rdwTitle` | 30342 | 8 | — | `_rdwTitleRack` `_toggleRdwActions` `openRackDrawer` |
| `_rdwTitleRack` | 30351 | 3 | `_rdwTitle` | `_toggleRdwActions` |
| `_reabrirConLoEscrito` | 27177 | 7 | `_flashModalHeader` `_setModalBusy` | `submitMultiEntry` |
| `_readAdjust` | 15148 | 60 | `_normKey` | `_moveFormProblem` `_syncAdjustCount` `_syncMoveMatTotal` |
| `_readFileAsBase64` | 36321 | 10 | — | `_onImportFileChange` `aiExtractFromIncoming` `aiExtractFromModal` `saveIncomingItem` |
| `_readMoveMaterial` | 31565 | 34 | — | `_moveTypeBarClick` |
| `_rebuildLocksIndex` | 7909 | 6 | `_normKey` | `_aplicarCandados` `_applyData` `_doUnlockMaterial` `_rehacerReserva` `submitLockMaterial` |
| `_rebuildStockNow` | 19784 | 17 | `_btnBusy` `_btnLabel` `_h` `_stripTags` `loadDataFromGoogle` `processMovement` `showToast` | `_renderSystemTab` |
| `_recomputeCfgDeck` | 28217 | 47 | `_cfgKey` `_cfgKnownValues` `_loadDismissed` `_renderCfgDeck` | `_cfgAddAll` `_cfgCardAction` `_clearTypedCfgValue` `_noteTypedCfgValue` `refreshDropdowns` |
| `_redrawLocGroups` | 23899 | 10 | `_locTypesInOrder` `_locUsage` `_renderLocGroup` `_wireLocDnD` `_wireLocMerge` | `_locBarra` `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_renderLocationsTab` `_trasMoverLoc` `_wireLocDnD` |
| `_redrawSettingsWhenFree` | 19522 | 12 | `_repintarAjustesSinSaltar` `_settingsFocusInPanel` | `_loadSettings` `_refrescarAjustesAbiertos` |
| `_refrescarAjustesAbiertos` | 19624 | 61 | `_ajustesAbiertos` `_firmaDeAjustes` `_hayMasEscrituras` `_loadMatList` `_loadSettings` `_redrawSettingsWhenFree` | `renderAll` |
| `_refrescarErrorLog` | 24488 | 20 | `_drawErrorLog` `_errLogFiltroActual` `_errorLogFilasNuevas` `_errorLogMeterArriba` `_h` `_he` `getErrorLog` `processMovement` | `_drawErrorLog` `_renderErrorLogTab` |
| `_refreshCatHelpers` | 8199 | 6 | — | `closeModal` `refreshCategoryDropdowns` |
| `_refreshMorningPopup` | 36160 | 35 | `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `renderAll` |
| `_refreshOpenExitForm` | 17999 | 10 | `_exitLiveNotice` `syncExitMatTotal` `syncExitRackAvail` | `loadDataFromGoogle` |
| `_refreshOpenRackDrawer` | 37698 | 23 | `_buildRackMap` `_normKey` `closeRackDrawer` `openRackDrawer` `showToast` | `_applyData` |
| `_refreshPmDatalist` | 19769 | 5 | `_he` | `_initMultiMatSection` `_loadSettings` |
| `_refreshSimHeader` | 24331 | 9 | — | `_wireSimilarGroups` |
| `_rehacerReserva` | 32126 | 26 | `_acWrite` `_h` `_humanErr` `_rebuildLocksIndex` `_repintarTrasReserva` `_stripTags` `lockMaterial` `showToast` | `_doUnlockMaterial` |
| `_releaseMediaPreviewBlob` | 31979 | 3 | — | `closeMediaPreview` `openMediaPreview` |
| `_reloadWhenIdle` | 16211 | 15 | `loadDataFromGoogle` | `_alsoArrivedSave` `_cierreDeTanda` `_doDeleteMovementRow` `_dqApply` `_restoreMovement` `_submitAttachmentYa` `_terminarPropagacion` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_removeReportIssuePhoto` | 10789 | 4 | `_renderReportIssuePreview` | `_renderReportIssuePreview` |
| `_renderAttachExistingDocs` | 27255 | 28 | `_he` `_privImgTag` `_toggleAttachRemove` `extractDriveId` | `_toggleAttachRemove` `openAttachModal` |
| `_renderCategoriesTab` | 23306 | 37 | `_catBarra` `_cfgAdd` `_escAttr` `_he` `nt` | `_pintarAjustes` |
| `_renderCfgDeck` | 28490 | 55 | `_cfgKey` `_cfgKnownValues` `_cfgScheduleDim` `_cfgWake` `_he` `_paintDeck` `_syncCfgBell` | `_recomputeCfgDeck` `_unqueueCfgAdd` |
| `_renderCompanyTab` | 19967 | 61 | `_coClearLogo` `_coCurrentLogoUrl` `_coLogoBoxHtml` `_coLogoPick` `_coUndoLogo` `_escAttr` `_infoIc` `_saveCompanyProfile` `_vigilarGuardar` | `_coClearLogo` `_coLogoPick` `_coUndoLogo` `_pintarAjustes` `_saveCompanyProfile` |
| `_renderEmailDrafts` | 34111 | 30 | `_eiSave` `_eiSkip` `_eiSyncMode` `_escAttr` `_he` | `runEmailImport` |
| `_renderErrorLogTab` | 24471 | 12 | `_drawErrorLog` `_refrescarErrorLog` | `_pintarAjustes` |
| `_renderImportPreview` | 22355 | 27 | `_impCabecera` `_impPintarTabla` `_wireImportSheetPicker` | `_parseImportSheet` |
| `_renderImportTab` | 22094 | 78 | `_downloadImportTemplate` `_drawImportHistory` `_limpiarFicheroImport` `_onImportFileChange` | `_pintarAjustes` |
| `_renderLocationsTab` | 23458 | 51 | `_locBloqueHuerfanas` `_locCreate` `_locShowNew` `_redrawLocGroups` | `_pintarAjustes` |
| `_renderLocGroup` | 23609 | 59 | `_escAttr` `_he` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_locWhyKept` `_reservasDeEstante` | `_redrawLocGroups` |
| `_renderMaterialsTab` | 25265 | 18 | `_filterMatList` `_loadMatList` `_matFiltroToggle` `_renderPacksPanel` | `_pintarAjustes` |
| `_renderMatFiltro` | 25760 | 82 | `_escAttr` `_he` `_matCampos` `_matContador` `_matFiltroAdd` `_matFiltroCampo` `_matFiltroNum` `_matFiltroOp` `_matFiltroQuitar` `_matFiltroReset` `_matFiltroTexto` `_matFiltroToggle` `_matFiltroVal` `_matValoresDe` | `_matFiltroAdd` `_matFiltroCampo` `_matFiltroOp` `_matFiltroQuitar` `_matFiltroReset` `_matFiltroToggle` `_matFiltroVal` |
| `_renderMonitor` | 32565 | 39 | `_escAttr` `_he` `_monItemHtml` `_monPintarResumen` `_monSectionHtml` `_shrinkMonitorNames` `nt` | `_monToggleCat` `monitorSelectAll` `openMonitorModal` |
| `_renderPacksPanel` | 25318 | 64 | `_he` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_packsPanelRows` `catBadge` | `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_renderMaterialsTab` |
| `_renderPermissionsTab` | 19847 | 70 | `_escAttr` `_he` `_infoIc` `_savePermSwitch` `_saveWarehouseRoleLabel` `_vigilarGuardar` | `_pintarAjustes` `_saveWarehouseRoleLabel` |
| `_renderPmDirectoryTab` | 24699 | 9 | `_drawPmDirectory` `_h` `_he` `_pmDirPoner` `getPmDirectory` `processMovement` | `_pintarAjustes` `_pmDirAdd` `_pmDirDelete` |
| `_renderPricesTab` | 25039 | 31 | `_canSeeCosts` `_escAttr` `_he` `_normKey` `_preciosCambiarCat` `_preciosPintarCuerpo` | `_pintarAjustes` |
| `_renderReportIssuePreview` | 10778 | 10 | `_escAttr` `_removeReportIssuePhoto` | `_onReportIssuePhotos` `_removeReportIssuePhoto` `openReportIssueModal` |
| `_renderSettingsTab` | 22925 | 4 | `_devolverLosQueSiguen` `_pintarAjustes` | `_applyCfgChangeLocally` `_loadSettings` `_repintarAjustesSinSaltar` `openSettingsModal` `switchSettingsTab` |
| `_renderSimilarGroups` | 24264 | 62 | `_cfgSimilar` `_he` `_loadSimDismissed` `_simGroupKey` | `_pintarAjustes` |
| `_renderSysDeck` | 38120 | 42 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_syncCfgBell` | `_announceSystemActivity` `_dismissSysCard` |
| `_renderSystemTab` | 20443 | 257 | `_applySysActSpot` `_basicApagarSecciones` `_drawDataCheck` `_fmtWhen` `_he` `_infoIc` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMovIdStatus` `_loadMoves` `_loadSpaceUsage` `_loadTrash` `_rebuildStockNow` `_runDataCheck` `_runInvariants` `_saveArchiveCutoff` `_sysActId` `_sysActRefHtml` `_sysCajaInicial` `_sysCargarSiAbierta` `_turnOnInvariants` | `_pintarAjustes` |
| `_renderTodoDeck` | 38090 | 29 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_qtyText` `_syncCfgBell` `_todoLoad` | `_announceSystemActivity` `_todoAdd` `_todoDo` `_todoDrop` |
| `_renderUsersTable` | 36606 | 50 | `_escAttr` `_he` `_roleBadge` `_syncUsrSelectAll` `_updateUsrActionBar` `toggleUsrSelect` | `_guardarUsuario_` `_loadUsersTable` `deleteUserPermanently` `toggleSelectedUsers` |
| `_repintarAjustesSinSaltar` | 19612 | 11 | `_renderSettingsTab` | `_redrawSettingsWhenFree` |
| `_repintarCajonSiProcede` | 30174 | 6 | `openRackDrawer` | `_doUnlockMany` `_repintarTrasReserva` `submitLockMaterial` |
| `_repintarSinSaltar` | 13242 | 6 | — | `_loadMoreMovements` `_loadOlderHistoryClicked` |
| `_repintarTrasReserva` | 32269 | 11 | `_repintarCajonSiProcede` `openMoveContents` `renderStock` `renderWarehouseMap` | `_doUnlockMaterial` `_rehacerReserva` |
| `_reportClientError` | 7826 | 10 | `_h` `_isForeignError` `logClientError` `processMovement` | — |
| `_reservaImpide` | 15992 | 22 | `_normKey` `_resvImpideDialogo` `_stripTags` `showToast` | `_errorConocido` |
| `_reservasActivas` | 7936 | 49 | `_normKey` | `_reservasDeEstante` `_reservasResumen` `releaseEmptyReservationsConfirm` |
| `_reservasDeEstante` | 8001 | 4 | `_normKey` `_reservasActivas` | `_renderLocGroup` |
| `_reservasResumen` | 7988 | 10 | `_reservasActivas` | `_reservasTiraHtml` `renderStats` |
| `_reservasTiraHtml` | 29896 | 96 | `_escAttr` `_he` `_qtyText` `_reservasResumen` `_resvFit` | `renderWarehouseMap` |
| `_resizeLogoFile` | 9694 | 23 | `showToast` | `_coLogoPick` `_wizLogoPick` |
| `_restoreMovement` | 20968 | 64 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progFinRestaurado` `_progStart` `_reloadWhenIdle` `_sysCacheDrop` `_trashDrop` `manageMaterial` `renderAll` `showToast` | `_paintTrash` |
| `_restoreTab` | 11239 | 22 | `_enTelefono` `showTab` | `loadDataFromGoogle` |
| `_resvFit` | 29885 | 8 | — | `_reservasTiraHtml` |
| `_resvImpideDialogo` | 30138 | 23 | `_showConfirm` `unlockMaterialConfirm` | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_reservaImpide` |
| `_roleBadge` | 36491 | 4 | `_displayRole` `_he` | `_renderUsersTable` |
| `_rotuloHistorico` | 13133 | 8 | `_btnLabel` | `_loadOlderHistoryClicked` `_spotMovementRows` |
| `_rotulosDeBarra` | 14061 | 27 | — | `drawInventoryCharts` |
| `_rowLeave` | 38252 | 20 | — | `_doDeleteMovementRow` `_rowLeaveAll` `_trashDrop` `_wireSimilarGroups` |
| `_rowLeaveAll` | 38280 | 8 | `_rowLeave` | `_cfgCall` `_cfgPickBarra` `_emptyTrash` `_locBarra` `_matCall` `_pmDirDelete` |
| `_rowModeBarHtml` | 8438 | 12 | `_he` `_rowModeHint` `setRowMode` | — |
| `_rowModeHint` | 8451 | 5 | — | `_applyRowMode` `_rowModeBarHtml` |
| `_runDataCheck` | 21377 | 17 | `_btnBusy` `_btnReset` `_drawDataCheck` `_h` `_humanErr` `processMovement` `runDataQualityScan` `showToast` | `_drawDataCheck` `_renderSystemTab` |
| `_runInvariants` | 21322 | 39 | `_btnBusy` `_btnLabel` `_he` `runInvariants` | `_renderSystemTab` |
| `_safeOn` | 39218 | 9 | — | — |
| `_saveArchiveCutoff` | 19775 | 8 | `_h` `_stripTags` `processMovement` `showToast` `updateConfig` | `_renderSystemTab` |
| `_saveCache` | 37612 | 12 | `_cacheDuenyo` | `loadDataFromGoogle` |
| `_saveColView` | 8946 | 7 | `_colCfg` | `_wireColEdit` `resetColEdit` |
| `_saveCompanyProfile` | 20042 | 40 | `_btnBusy` `_btnLabel` `_h` `_renderCompanyTab` `_settingMsg` `applyCompanyBranding` `processMovement` `saveCompanyProfile` | `_renderCompanyTab` |
| `_saveDailyReport` | 21245 | 32 | `_btnBusy` `_btnDone` `_drawDailyReport` `_h` `_loadDailyReport` `_sysRemember` `processMovement` `saveDailyReportSettings` `showToast` | `_drawDailyReport` |
| `_savePermSwitch` | 19946 | 20 | `_h` `processMovement` `setRolePerms` `showToast` | `_renderPermissionsTab` |
| `_saveWarehouseRoleLabel` | 19918 | 27 | `_applyWarehouseRoleLabel` `_btnBusy` `_btnDone` `_h` `_renderPermissionsTab` `_setAccountIdentity` `processMovement` `setWarehouseRoleLabel` `showToast` | `_renderPermissionsTab` |
| `_selectedMovements` | 13361 | 7 | `_movsTodos` | `_updateMovActionBar` `deleteSelectedMovements` `editSelectedMovement` `printSelectedLabels` |
| `_selectedStockRows` | 11650 | 9 | — | `_liveStockSelection` `_updateStockSelectBar` `exitSelectedStock` |
| `_selectedUsers` | 36507 | 5 | `_usrPickable` | `_updateUsrActionBar` `deleteSelectedUser` `editSelectedUser` `toggleSelectedUsers` |
| `_sendDailyReportNow` | 21278 | 16 | `_btnBusy` `_btnDone` `_h` `processMovement` `sendDailyReportNow` `showToast` | `_drawDailyReport` |
| `_setAccountIdentity` | 41093 | 73 | `_avatarColor` `_displayRole` `_he` `_initialsFor` `_lineaVersion` `_pintarVersionAjustes` | `_quienGuardar` `_saveWarehouseRoleLabel` `applyRoleUI` `loadDataFromGoogle` |
| `_setColBarMode` | 9142 | 19 | `_colBarEl` | `_cerrarEditorDeColumnas` `finishColEdit` `toggleColEdit` |
| `_setDarkUI` | 39054 | 6 | — | `toggleDarkMode` |
| `_setFavicon` | 10225 | 4 | — | `applyCompanyBranding` |
| `_setModalBusy` | 7845 | 28 | — | `_busyRetry` `_reabrirConLoEscrito` `_submitAttachmentYa` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_settingMsg` | 26671 | 11 | — | `_cfgCall` `_loadSettings` `_matCall` `_matSetBusy` `_saveCompanyProfile` |
| `_settingsFocusInPanel` | 19515 | 6 | — | `_redrawSettingsWhenFree` |
| `_settingsTabVisible` | 19474 | 5 | — | `_filterSettingsSidebar` |
| `_shieldObserve` | 26893 | 6 | `_shieldOverlays` | `_initModalShield` `_syncModalShield` |
| `_shieldOverlays` | 26855 | 3 | — | `_shieldObserve` `_topOpenOverlay` |
| `_shortStockFix` | 16015 | 92 | `_normKey` `_qty` `_shortStockInfo` `renderAll` `showToast` `syncExitMatTotal` `syncExitRackAvail` | `_errorConocido` |
| `_shortStockInfo` | 15478 | 7 | — | `_shortStockFix` |
| `_showAccessDeniedScreen` | 37237 | 37 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` | `loadDataFromGoogle` |
| `_showConfirm` | 41220 | 46 | — | `_aiRemoveKey` `_catBarra` `_categoriaDesconocida` `_cfgAddAll` `_cfgPickBarra` `_clearErrorLog` `_emptyTrash` `_escAbrir` `_fillMovIds` `_gemeloConfundible` `_locBarra` `_locDeleteGroup` `_locLabelsPrint` `_matBarra` `_ofrecerCorregirLaEntrada` `_packsPanelDelete` `_pmDirDelete` `_quitarFotoDeEstante` `_resvImpideDialogo` `_ubicacionDesconocida` `_undoImport` `_vacDeshacer` `_wireSimilarGroups` `closeMoveModalGuarded` `deleteIncomingItem` `deleteMovementRow` `deleteSelectedMovements` `deleteUserPermanently` `exitSelectedStock` `releaseEmptyReservationsConfirm` `resetColEdit` `saveUser` `submitAttachment` `submitMultiEntry` `submitMultiExit` `toggleSelectedUsers` `unlockMaterialConfirm` |
| `_showGoogleSignIn` | 37052 | 50 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` `_startGoogleLogin` | `loadDataFromGoogle` |
| `_showMovementRows` | 20354 | 11 | `_spotMovementRows` `closeModal` `renderMovements` `showTab` | `_sysActRefHtml` `_verLaEntradaDeLaEntrega` |
| `_showPrompt` | 41282 | 31 | `_he` | `_locRenameGroup` `_matBarra` `_packsPanelEdit` |
| `_showSetupNudge` | 10045 | 24 | `_dismissNudge` `_he` `_nudgeMissing` `_nudgeSetUpNow` | `_nudgeSettingsClosed` `loadDataFromGoogle` |
| `_showSplashReload` | 39139 | 13 | — | — |
| `_shrinkMonitorNames` | 32672 | 12 | — | `_renderMonitor` `openMonitorModal` |
| `_sideOn` | 10341 | 1 | — | `_syncBrandWidth` |
| `_sideRestore` | 10391 | 5 | — | — |
| `_sideToggle` | 10375 | 15 | — | — |
| `_signOut` | 37222 | 14 | `_borrarCache` `loadDataFromGoogle` | — |
| `_simGroupKey` | 24250 | 3 | `_cfgNorm` | `_dismissSimGroup` `_renderSimilarGroups` |
| `_sincronizarBotonFiltros` | 12463 | 23 | — | `renderMovements` |
| `_sincronizarTarjetas` | 12511 | 7 | `_enModoTarjeta` | `_sincronizarTarjetasMov` `_wireTarjetas` `renderStock` |
| `_sincronizarTarjetasMov` | 12507 | 3 | `_sincronizarTarjetas` | `renderMovements` |
| `_soleRackFor` | 31604 | 7 | `_normKey` `nt` | `_applyMoveMaterial` |
| `_spotMovementRows` | 20378 | 59 | `_btnBusy` `_h` `_movRowIndexAt` `_rotuloHistorico` `_spotMs` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_showMovementRows` |
| `_spotMs` | 20374 | 3 | — | `_spotMovementRows` |
| `_startGoogleLogin` | 37115 | 106 | `_idDeDespliegue` `pollLogin` | `_showGoogleSignIn` |
| `_statLabel` | 26280 | 3 | `_infoIc` | `renderProjectView` `renderStats` |
| `_stockLocks` | 11093 | 10 | `_findLock` | `renderStock` |
| `_stockMatchesFor` | 17553 | 3 | `_materialesParecidos` | `_checkIncomingSuggest` |
| `_stockState` | 11060 | 7 | — | `renderStock` `stockBadge` |
| `_stripTags` | 15487 | 9 | — | `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_guardarPrecio` `_handleRackPhotoFileChange` `_humanErr` `_loadOlderHistoryClicked` `_mismoSitio` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_rehacerReserva` `_reservaImpide` `_saveArchiveCutoff` `_tandaPaso` `_vacPorque` `_vacSubmit` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_submitAttachmentYa` | 26724 | 53 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_reloadWhenIdle` `_setModalBusy` `closeModal` `processMovement` `renderAll` `showToast` | `submitAttachment` |
| `_sugAbrir` | 18167 | 31 | `_he` `_sugCaja` `_sugCerrar` `_sugColocar` `_sugFiltrar` `_sugOpciones` `_sugTieneCajaRica` `_sugTitulo` | `_ayudaDeNombres` `_sugArrancar` |
| `_sugApuntarA` | 18311 | 6 | — | `_marcarSitioDeFuera` `_origProjMostrar` `_syncTransferSrcRacks` |
| `_sugArrancar` | 18336 | 72 | `_esCampoDeUbicacion` `_prepararRanurasDeUbicacion` `_ranuraDeUbicacion` `_sugAbrir` `_sugCaja` `_sugCerrar` `_sugColocar` `_sugDesengancharLista` `_sugDesengancharTodas` `_sugElegir` `_sugMarcar` | — |
| `_sugCaja` | 18111 | 15 | — | `_sugAbrir` `_sugArrancar` |
| `_sugCerrar` | 18161 | 5 | — | `_ayudaDeNombres` `_sugAbrir` `_sugArrancar` `_sugElegir` |
| `_sugColocar` | 18237 | 20 | `_enModoTarjeta` | `_sugAbrir` `_sugArrancar` |
| `_sugDesengancharLista` | 18294 | 6 | — | `_sugArrancar` `_sugDesengancharTodas` |
| `_sugDesengancharTodas` | 18328 | 7 | `_sugDesengancharLista` | `_sugArrancar` |
| `_sugElegir` | 18258 | 12 | `_sugCerrar` | `_sugArrancar` |
| `_sugFiltrar` | 18140 | 11 | — | `_sugAbrir` |
| `_suggestedDocName` | 27306 | 10 | — | `addDocGroup` |
| `_sugListaDe` | 18323 | 4 | — | `_esCampoDeUbicacion` |
| `_sugMarcar` | 18271 | 9 | — | `_sugArrancar` |
| `_sugOpciones` | 18128 | 8 | — | `_sugAbrir` |
| `_sugTieneCajaRica` | 18154 | 6 | — | `_sugAbrir` |
| `_sugTitulo` | 18209 | 11 | — | `_sugAbrir` |
| `_syncAdjustCount` | 15209 | 45 | `_readAdjust` `_syncMoveMatTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `setModalType` |
| `_syncBrandWidth` | 10705 | 40 | `_sideOn` | `_fitAppLogo` `applyCompanyBranding` |
| `_syncCabecera` | 10311 | 11 | — | — |
| `_syncCfgBell` | 28679 | 114 | `_cfgCardAction` `_cfgKey` `_dismissSysCard` `_fmtWhen` `_he` `_qtyText` `_todoDo` `_todoDrop` `_todoLoad` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_syncCostLabel` | 17021 | 12 | `_costLabelFor` `_he` `_packFactor` `_syncPackCostMath` `_syncPackNote` | `_matLineTpl` `_packSave` |
| `_syncCostZeroHint` | 17212 | 11 | — | `_matLineTpl` |
| `_syncEntryOffer` | 33226 | 11 | — | `_markArrivedFromPopup` `openIncomingModal` |
| `_syncModalShield` | 26900 | 40 | `_flotaEncima_` `_shieldObserve` `_topOpenOverlay` | `_initModalShield` |
| `_syncMoveMatTotal` | 15109 | 29 | `_readAdjust` | `_applyMoveMaterial` `_fueraAplicar` `_fueraOrigenAuto` `_syncAdjustCount` `setModalType` `validateTransferRows` |
| `_syncMoveTypeBarForRdw` | 31524 | 13 | — | `_rdwMoveFromDrawer` `openMoveModal` |
| `_syncMovSelectAll` | 13345 | 12 | — | `_clearMovSelection` `renderMovements` `toggleMovSelect` |
| `_syncPackCostMath` | 17178 | 21 | `_infoIc` `_packFactor` | `_matLineTpl` `_syncCostLabel` |
| `_syncPackNote` | 17050 | 27 | `_he` `_isPackUnit` `_packAsk` `_packFactor` | `_syncCostLabel` |
| `_syncProductLinks` | 10255 | 23 | — | `applyCompanyBranding` |
| `_syncSaveDisabledForBadFiles` | 27541 | 7 | `_hasRejectedFiles` | `_updateDocPhotoCount` |
| `_syncSettingsTabButtons` | 22859 | 5 | — | `_pintarAjustes` |
| `_syncTransferSrcRacks` | 14271 | 14 | `_escAttr` `_he` `_sugApuntarA` | `renderTransferLocPicker` |
| `_syncUsrSelectAll` | 36532 | 12 | — | `_renderUsersTable` `toggleUsrSelect` |
| `_sysActId` | 20085 | 1 | — | `_renderSystemTab` |
| `_sysActRefHtml` | 20131 | 13 | `_he` `_showMovementRows` | `_renderSystemTab` |
| `_sysCacheDrop` | 21100 | 1 | — | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_restoreMovement` `_tandaPaso` `_trashDrop` `_undoImport` `_vacDeshacerAhora` |
| `_sysCacheGet` | 21083 | 14 | — | `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` |
| `_sysCachePut` | 21097 | 3 | — | `_guardarUsuario_` `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` `deleteUserPermanently` `toggleSelectedUsers` |
| `_sysCajaInicial` | 39610 | 5 | `_he` `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysCargarSiAbierta` | 39584 | 4 | `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysLoad` | 21864 | 60 | `_he` `_sysRemember` | `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMoves` `_loadSpaceUsage` |
| `_sysRemember` | 21855 | 5 | — | `_saveDailyReport` `_sysLoad` `_vacDeshacerAhora` |
| `_sysRutina` | 37892 | 1 | — | `_announceSystemActivity` |
| `_sysSeccionBloqueada` | 39579 | 3 | — | `_sysCajaInicial` `_sysCargarSiAbierta` |
| `_tandaPaso` | 13578 | 101 | `_busyDelay` `_h` `_isBusyError` `_progEnd` `_progFinish` `_progPararQuitar` `_progStepN` `_quitarMovimientosPorId` `_stripTags` `_sysCacheDrop` `deleteMovements` `loadDataFromGoogle` `processMovement` `showToast` | `_borrarEnTanda` |
| `_terminarPropagacion` | 20329 | 15 | `_reloadWhenIdle` `_verLaEntradaDeLaEntrega` `renderAll` `showToast` | `_propagarALaEntrada` |
| `_textoDeshecho` | 22770 | 14 | — | `_undoImport` |
| `_thisWeeksDeliveries` | 34546 | 15 | `_incStillPending` `_isoDate` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `_timeOfDayGreeting` | 36206 | 6 | — | `_applyMorningGreeting` |
| `_tipEnter` | 26387 | 9 | `_tipShow` | — |
| `_tipFollow` | 26427 | 8 | `_tipHide` `_tipPlace` | — |
| `_tipHide` | 26381 | 5 | — | `_tipFollow` |
| `_tipNode` | 26324 | 9 | — | `_tipPlace` `_tipShow` |
| `_tipPlace` | 26364 | 1 | `_floatPlace` `_tipNode` | `_tipFollow` `_tipShow` |
| `_tipShow` | 26366 | 14 | `_tipNode` `_tipPlace` | `_tipEnter` |
| `_toastIgual` | 38920 | 13 | — | `showToast` |
| `_todayIso` | 34257 | 3 | `_isoDate` | `exportMovementsCSV` `exportProjectCSV` `openMoveModal` |
| `_todoAdd` | 38030 | 22 | `_renderTodoDeck` `_todoLoad` `_todoSave` `showToast` | `saveIncomingItem` |
| `_todoDo` | 38074 | 15 | `_entryFromIncoming` `_renderTodoDeck` `_todoLoad` | `_paintDeck` `_syncCfgBell` |
| `_todoDrop` | 38067 | 6 | `_renderTodoDeck` `_todoLoad` `_todoSave` | `_entryTodoResolve` `_paintDeck` `_syncCfgBell` |
| `_todoLoad` | 38010 | 12 | — | `_renderTodoDeck` `_syncCfgBell` `_todoAdd` `_todoDo` `_todoDrop` |
| `_todoSave` | 38023 | 4 | — | `_todoAdd` `_todoDrop` |
| `_toggleAttachRemove` | 27284 | 4 | `_renderAttachExistingDocs` | `_renderAttachExistingDocs` |
| `_toggleBackup` | 22045 | 19 | `_drawBackupBox` `_h` `_loadBackupStatus` `processMovement` `setBackupEnabled` `showToast` | `_drawBackupBox` |
| `_toggleMovFiltros` | 12458 | 4 | — | — |
| `_toggleRdwActions` | 30355 | 21 | `_rdwTitle` `_rdwTitleRack` | — |
| `_tokensDeNombre` | 27855 | 3 | `nt` | `_findSimilarMaterial` |
| `_topOpenOverlay` | 26862 | 10 | `_shieldOverlays` | `_onShieldKeydown` `_syncModalShield` |
| `_trashDrop` | 21035 | 15 | `_escAttr` `_loadTrash` `_paintTrash` `_rowLeave` `_sysCacheDrop` `_sysCacheGet` `_sysCachePut` | `_restoreMovement` |
| `_trasMoverLoc` | 24073 | 5 | `_locMarkDirty` `_redrawLocGroups` | `_locBarra` |
| `_triggerRackPhotoUpload` | 31992 | 4 | — | — |
| `_turnOnInvariants` | 21362 | 14 | `_btnBusy` `_btnLabel` `installInvariantsTrigger` `showToast` | `_renderSystemTab` |
| `_ubicacionDesconocida` | 15747 | 74 | `_crearUbicacionYSeguir` `_ponerUbicacion` `_showConfirm` | `_errorConocido` |
| `_ubicacionesConocidas` | 29072 | 8 | — | `_avisarUbicacion` |
| `_ubicacionNoExiste` | 15541 | 17 | — | `_primeraUbicacionMala` |
| `_undoImport` | 22785 | 68 | `_btnBusy` `_btnReset` `_drawImportHistory` `_h` `_progEnd` `_progStart` `_showConfirm` `_sysCacheDrop` `_textoDeshecho` `loadDataFromGoogle` `processMovement` `showToast` `undoImport` | `_drawImportHistory` |
| `_unqueueCfgAdd` | 28265 | 9 | `_cfgKey` `_deckCardLeave` `_renderCfgDeck` | `_cfgAddInline` |
| `_updateDocPhotoCount` | 27634 | 25 | `_syncSaveDisabledForBadFiles` | `_addRejectedFileChip` `_handlePhotoFiles` `addDocGroup` `addDriveRef` |
| `_updateMovActionBar` | 13369 | 35 | `_movCanAct` `_selectedMovements` | `_clearMovSelection` `deleteSelectedMovements` `renderMovements` `toggleMovSelect` `toggleMovSelectAll` |
| `_updateMoveSubmitState` | 8365 | 13 | `_moveFormProblem` | `_applyMoveMaterial` `_entryFromIncoming` `closeModal` `openMoveModal` |
| `_updateStockSelectBar` | 11660 | 13 | `_selectedStockRows` | `clearStockSelection` `renderStock` `toggleStockSelect` |
| `_updateUsrActionBar` | 36556 | 49 | `_selectedUsers` | `_renderUsersTable` `toggleUsrSelect` `toggleUsrSelectAll` |
| `_userCellHtml` | 9323 | 11 | `_escAttr` `_he` `_personName` | `renderMovements` |
| `_userFormMsg` | 36888 | 8 | — | `_guardarUsuario_` `deleteUserPermanently` `resetUserForm` `saveUser` |
| `_userInlineHtml` | 9358 | 7 | `_escAttr` `_he` `_personName` | `_paintTrash` |
| `_usrPickable` | 36505 | 1 | — | `_selectedUsers` |
| `_vacAbrirDesdeEstante` | 30497 | 4 | `closeRackDrawer` `openMoveContents` | `openRackDrawer` |
| `_vacAll` | 30816 | 4 | `_vacRedibujar` | — |
| `_vacAviso` | 30821 | 6 | — | `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacClave` | 30493 | 3 | `_normKey` | `_vacElegidas` `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacCorto` | 30484 | 5 | — | `_vacSubmit` |
| `_vacDeshacer` | 30869 | 15 | `_showConfirm` `_vacDeshacerAhora` | `_paintMoves` `_vacSubmit` |
| `_vacDeshacerAhora` | 30885 | 55 | `_acWrite` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_paintMoves` `_sysCacheDrop` `_sysRemember` `loadDataFromGoogle` `showToast` `undoMoveBatch` | `_vacDeshacer` |
| `_vacDestAllChanged` | 30784 | 14 | `_vacEstaMixto` `_vacRedibujar` | — |
| `_vacDestinos` | 30713 | 7 | `_normKey` | `openMoveContents` |
| `_vacElegidas` | 30830 | 23 | `_qty` `_vacClave` | `_vacRedibujar` `_vacSubmit` |
| `_vacEstaMixto` | 30778 | 5 | — | `_vacDestAllChanged` |
| `_vacInfo` | 30731 | 8 | — | — |
| `_vacLotes` | 31081 | 8 | — | `_vacRedibujar` `_vacSubmit` |
| `_vacOpcionMixta` | 30774 | 4 | — | `_vacSincroDestino` |
| `_vacPorque` | 31096 | 8 | `_stripTags` | `_vacSubmit` |
| `_vacRedibujar` | 30941 | 99 | `_vacAviso` `_vacClave` `_vacElegidas` `_vacLotes` `_vacSincroDestino` | `_vacAll` `_vacDestAllChanged` `_vacSubmit` `openMoveContents` |
| `_vacSincroDestino` | 30800 | 12 | `_vacOpcionMixta` | `_vacRedibujar` |
| `_vacSubmit` | 31105 | 200 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_errorConocido` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_normKey` `_stripTags` `_vacAviso` `_vacClave` `_vacCorto` `_vacDeshacer` `_vacElegidas` `_vacLotes` `_vacPorque` `_vacRedibujar` `closeModal` `loadDataFromGoogle` `moveLocationContents` `openMoveContents` `renderAll` `showToast` | — |
| `_valorLegible` | 20193 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_verLaEntradaDeLaEntrega` | 20345 | 8 | `_entradasDeLaEntrega` `_showMovementRows` `showToast` | `_terminarPropagacion` |
| `_vigilarGuardar` | 38357 | 49 | — | `_barraMarcados` `_drawDailyReport` `_renderCompanyTab` `_renderPermissionsTab` |
| `_vigilarVentanasQueSeAbren` | 38527 | 65 | `_btnReset` `_equisMedir` | — |
| `_visibleColCount` | 8954 | 9 | `_colHidden` `_colOrder` `_colSuppressed` | `renderMovements` `renderStock` |
| `_weekArrivals` | 34430 | 11 | `_incInWeek` `_incOnDay` | `openWeekSchedule` `showMorningPopup` |
| `_weekBounds` | 34397 | 6 | `_isoDate` | `_incInWeek` `_overdueThisWeek` |
| `_wireColEdit` | 9239 | 50 | `_colCfg` `_colHidden` `_colOrder` `_saveColView` | `renderColHead` `renderMovements` |
| `_wireImportSheetPicker` | 22276 | 4 | `_parseImportSheet` | `_parseImportSheet` `_renderImportPreview` |
| `_wireLocDnD` | 24079 | 52 | `_locMarkDirty` `_redrawLocGroups` | `_redrawLocGroups` |
| `_wireLocMerge` | 23913 | 6 | `_locBarra` | `_redrawLocGroups` |
| `_wireSimilarGroups` | 24341 | 59 | `_applyMergeLocally` `_btnBusy` `_dismissSimGroup` `_h` `_mergeFailed` `_refreshSimHeader` `_rowLeave` `_showConfirm` `mergeConfigValues` `processMovement` | `_pintarAjustes` |
| `_wireTarjetas` | 12541 | 42 | `_cerrarEditorDeColumnas` `_enModoTarjeta` `_sincronizarTarjetas` | `_wireTarjetasMov` `_wireTarjetasStock` |
| `_wireTarjetasMov` | 12534 | 1 | `_wireTarjetas` | — |
| `_wireTarjetasStock` | 12535 | 1 | `_wireTarjetas` | — |
| `_wizAddEmpty` | 9768 | 10 | `_wizCaja` `_wizDibuja` | `_wizHd` `_wizTecla` `wizRender` |
| `_wizAddUserRow` | 9917 | 11 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` `wizRender` |
| `_wizCaja` | 9757 | 5 | — | `_wizAddEmpty` `_wizDibuja` `_wizParpadea` |
| `_wizChoca` | 9781 | 6 | `_wizLee` | `_wizCommit` |
| `_wizCommit` | 9803 | 17 | `_wizChoca` `_wizNorm` `_wizParpadea` `_wizPone` `showToast` | `_wizDibuja` `_wizTecla` |
| `_wizDibuja` | 9841 | 31 | `_escAttr` `_wizCaja` `_wizCommit` `_wizLee` `_wizQuita` `_wizTecla` | `_wizAddEmpty` `_wizGenerate` `_wizPreset` `_wizQuita` `wizRender` |
| `_wizDrawUsers` | 9938 | 15 | `_escAttr` `_wizAddUserRow` `_wizRemoveUser` | `_wizAddUserRow` `_wizRemoveUser` `wizRender` |
| `_wizExpand` | 9881 | 11 | — | `_wizGenerate` |
| `_wizGenerate` | 9893 | 18 | `_wizDibuja` `_wizExpand` `showToast` | `wizRender` |
| `_wizHd` | 9873 | 5 | `_wizAddEmpty` | `wizRender` |
| `_wizLee` | 9751 | 3 | — | `_wizChoca` `_wizDibuja` `_wizTecla` |
| `_wizLogoPick` | 9718 | 9 | `_resizeLogoFile` | `wizRender` |
| `_wizNorm` | 9762 | 1 | — | `_wizCommit` `_wizPurga` `wizValidate` |
| `_wizParpadea` | 9790 | 9 | `_wizCaja` | `_wizCommit` |
| `_wizPone` | 9754 | 3 | — | `_wizCommit` `_wizTecla` |
| `_wizPreset` | 9728 | 6 | `_wizDibuja` | `wizRender` |
| `_wizPurga` | 9834 | 6 | `_wizNorm` | `wizCollect` |
| `_wizQuita` | 9779 | 1 | `_wizDibuja` | `_wizDibuja` |
| `_wizRemoveUser` | 9928 | 1 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` |
| `_wizSyncUsers` | 9930 | 7 | — | `_wizAddUserRow` `_wizRemoveUser` `wizFinish` |
| `_wizTecla` | 9821 | 11 | `_wizAddEmpty` `_wizCommit` `_wizLee` `_wizPone` | `_wizDibuja` |
| `_wqPump` | 16307 | 6 | `_cierreDeTanda` | `_acWrite` |
| `abrirAjustesEn` | 8148 | 5 | `_puedeAbrirAjustes` `openSettingsModal` | `openCategorySettings` `renderWarehouseMap` |
| `abrirNovedades` | 40963 | 20 | `_nvGuardar` `_nvPintar` `_nvPintarPunto` | `_nvAlArrancar` |
| `addDocGroup` | 27319 | 93 | `_arrastrarParaOrdenar` `_camaraOtraVez` `_handlePhotoFiles` `_he` `_suggestedDocName` `_updateDocPhotoCount` `addDriveRef` `toggleDriveAttach` `triggerCameraCapture` `triggerGalleryPick` | `resetAttachDocBuilder` `resetDocBuilder` |
| `addDriveRef` | 27602 | 31 | `_updateDocPhotoCount` `extractDriveId` `showToast` | `addDocGroup` |
| `addExitLocRowMat` | 17879 | 24 | `_escAttr` `removeExitLocRowMat` `syncExitMatTotal` `syncExitRackAvail` | `addExitMatLine` `autoFillExitMatRows` |
| `addExitMatLine` | 17804 | 65 | `_catHelperHtml` `_catOptionsElegir` `_checkExitMatSuggest` `addExitLocRowMat` `autoFillExitMatRows` `removeExitMatLine` `syncExitRackAvail` `updateExitMatNameList` | `_fillExitLinesFrom` `_initMultiExitSection` |
| `addExitRow` | 14177 | 20 | `removeExitRow` `updateExitTotal` `validateExitRows` | `autoFillExitRows` `openMoveModal` |
| `addLocRow` | 14134 | 20 | `removeLocRow` `updateLocTotal` `updateNotifyPreview` | `openMoveModal` |
| `addLocRowMat` | 17399 | 14 | `_attachMatLocQtyListener` `removeLocRowMat` `syncMatLineQty` | `_matLineTpl` `addMatLine` |
| `addMatLine` | 17347 | 29 | `_fillSharedFromHistory` `_matLineTpl` `addLocRowMat` `updateMatLineNameList` `updateMultiMatTotal` | `_initMultiMatSection` |
| `addTransferRow` | 14345 | 43 | `removeTransferRow` `renderTransferLocPicker` `validateTransferRows` | `_initMultiTransferSection` `_prefillMoveModalMaterial` `addTransferRowFromChip` |
| `addTransferRowFromChip` | 14309 | 35 | `_qty` `addTransferRow` `renderTransferLocPicker` `validateTransferRows` | `renderTransferLocPicker` |
| `adjustIsDown` | 10981 | 3 | — | `renderMovements` `renderProjectView` |
| `aiExtractFromIncoming` | 36410 | 27 | `_applyAiResultToIncomingModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `aiExtractFromModal` | 36348 | 24 | `_applyAiResultToEntryModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `applyCompanyBranding` | 10134 | 87 | `_fetchPrivateFile` `_fitAppLogo` `_setFavicon` `_syncBrandWidth` `_syncProductLinks` | `_saveCompanyProfile` `loadDataFromGoogle` |
| `applyRoleUI` | 40240 | 69 | `_basicPintar` `_escPintarBoton` `_ponerEquis` `_puedeAbrirAjustes` `_setAccountIdentity` | `loadDataFromGoogle` |
| `applySimilarHint` | 27951 | 36 | `checkStock` `nt` `showToast` `updateNotifyPreview` | — |
| `autoExtractName` | 15305 | 9 | `updateNotifyPreview` | — |
| `autoFillExitMatRows` | 18885 | 18 | `_normKey` `addExitLocRowMat` `nt` `showToast` `syncExitRackAvail` | `_applyExitMatSuggest` `_fillExitLinesFrom` `addExitMatLine` |
| `autoFillExitRows` | 14460 | 27 | `_normKey` `addExitRow` `nt` | — |
| `buildDocMap` | 11588 | 45 | `_mdyToIso` `nt` | `renderStock` |
| `catBadge` | 11014 | 5 | `_he` `nt` | `_filterMatList` `_incItemHtml` `_incRowHtml` `_monSectionHtml` `_renderPacksPanel` `renderMovements` `renderStock` |
| `cerrarNovedades` | 40984 | 5 | `_nvPintarPunto` | `_nvPintar` |
| `checkMorningPopup` | 34321 | 20 | `_incOnDay` `_incStillPending` `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `loadDataFromGoogle` |
| `checkStock` | 15256 | 38 | `_fillQtyFromAvail` `_he` `_normKey` `locSummary` `nt` | `_applyAiResultToEntryModal` `_applyMoveMaterial` `_prefillMoveModalMaterial` `applySimilarHint` `setModalType` |
| `clearStockSelection` | 11674 | 5 | `_updateStockSelectBar` | `closeModal` |
| `closeAccountMenu` | 41040 | 11 | — | `openLegal` |
| `closeIfOutside` | 27007 | 5 | `_flashModalHeader` | — |
| `closeMediaPreview` | 31983 | 8 | `_releaseMediaPreviewBlob` | — |
| `closeModal` | 26977 | 26 | `_btnReset` `_clearRowModes` `_nudgeSettingsClosed` `_refreshCatHelpers` `_updateMoveSubmitState` `clearStockSelection` `refreshCategoryDropdowns` `refreshDropdowns` `resetAttachDocBuilder` | `_aiSetupFromEmail` `_cerrarYSeguir` `_emailImportAMano` `_emailSaveAll` `_guardarUsuario_` `_incDupCrearIgual` `_incDupEditarLaQueExiste` `_incomingDeleted` `_quienGuardar` `_quienSaltar` `_showMovementRows` `_submitAttachmentYa` `_vacSubmit` `closeMoveModalGuarded` `deleteUserPermanently` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` |
| `closeMorningPopup` | 36310 | 9 | `_isoDate` | — |
| `closeMoveModalGuarded` | 27211 | 12 | `_moveModalHasData` `_showConfirm` `closeModal` | — |
| `closeRackDrawer` | 31803 | 4 | — | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_refreshOpenRackDrawer` `_vacAbrirDesdeEstante` |
| `deleteIncomingItem` | 33944 | 11 | `_doDeleteIncomingItem` `_showConfirm` | — |
| `deleteMovementRow` | 13256 | 17 | `_doDeleteMovementRow` `_movPorClave` `_progStart` `_showConfirm` | `renderMovements` |
| `deleteSelectedMovements` | 13480 | 52 | `_borrarEnTanda` `_doDeleteMovementRow` `_progStart` `_selectedMovements` `_showConfirm` `_updateMovActionBar` | — |
| `deleteSelectedUser` | 36876 | 6 | `_selectedUsers` `deleteUserPermanently` | — |
| `deleteUserPermanently` | 36829 | 43 | `_btnBusy` `_btnDone` `_h` `_renderUsersTable` `_showConfirm` `_sysCachePut` `_userFormMsg` `closeModal` `deleteUserRow` `processMovement` `showToast` | `deleteSelectedUser` |
| `dismissToast` | 39044 | 6 | — | `_limpiarGuardando` `showToast` |
| `displayName` | 9290 | 3 | — | `exportMovementsCSV` `exportProjectCSV` `renderMovements` `renderProjectView` `sendPmGroupedEmails_` `updateMatList` |
| `drawInventoryCharts` | 14090 | 42 | `_cargarCharts` `_rotulosDeBarra` | — |
| `editSelectedMovement` | 13450 | 5 | `_selectedMovements` `openEditMovModal` | — |
| `editSelectedUser` | 36664 | 5 | `_selectedUsers` `editUser` | — |
| `editUser` | 36773 | 28 | `_mostrarInvitar` | `editSelectedUser` |
| `exitSelectedStock` | 11715 | 59 | `_exitBloqueado` `_fillExitLinesFrom` `_selectedStockRows` `_showConfirm` `openMoveModal` | — |
| `exportMovementsCSV` | 29559 | 17 | `_csvCell` `_movsTodos` `_todayIso` `displayName` `nt` | — |
| `exportProjectCSV` | 29577 | 16 | `_csvCell` `_todayIso` `displayName` `nt` | — |
| `extractDriveId` | 12188 | 10 | — | `_fetchPrivateFile` `_renderAttachExistingDocs` `addDriveRef` `renderDocLinks` `renderStock` |
| `finishColEdit` | 9181 | 31 | `_colCfg` `_colDef` `_h` `_labelKey` `_ownsLabelKey` `_setColBarMode` `processMovement` `saveColumnPrefs` `showToast` | — |
| `getBase64` | 9416 | 31 | `_leerBase64Crudo` | `_onReportIssuePhotos` |
| `loadDataFromGoogle` | 37308 | 199 | `_announceSystemActivity` `_applyData` `_checkVersionMatch` `_connDatosAlDia` `_handleNeedsSetup` `_he` `_hideSplash` `_loadCache` `_nvAlArrancar` `_offerSetupIfUnconfigured` `_refreshOpenExitForm` `_restoreTab` `_saveCache` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showSetupNudge` `applyCompanyBranding` `applyRoleUI` `checkMorningPopup` `getInitialData` `getSetupState` `refreshCategoryDropdowns` `refreshDropdowns` `refreshProjectDropdown` `renderActiveUsers` `renderAll` `setConnStatus` `setLoading` `showToast` | `_applyCfgChangeLocally` `_catBarra` `_cfgPickBarra` `_commitImport` `_emailSaveAll` `_incomingDeleted` `_locBarra` `_matCall` `_pulseOk` `_rebuildStockNow` `_reloadWhenIdle` `_signOut` `_tandaPaso` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `wizFinish` |
| `locSummary` | 10822 | 6 | — | `checkStock` `renderStock` |
| `monitorSelectAll` | 32705 | 15 | `_renderMonitor` | — |
| `moveBadge` | 10950 | 17 | `normMT` | `renderMovements` |
| `normMT` | 10943 | 6 | `nt` | `moveBadge` `refreshDropdowns` `renderMovements` `renderProjectView` `renderStats` `rowClass` |
| `nt` | 8010 | 1 | — | `_buildRackMap` `_catLabelFor` `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_entryFromIncoming` `_exitLiveNotice` `_fillEditGapsFromHistory` `_fillExitLinesFrom` `_fillSharedFromHistory` `_findSimilarMaterial` `_fueraAplicar` `_fueraDelMaterial` `_fueraOrigenAuto` `_fueraSobrante` `_fueraSugerir` `_incDupPreguntar` `_incDuplicados` `_incMatchesMove` `_lvReasons` `_materialesParecidos` `_monToggleItem` `_renderCategoriesTab` `_renderMonitor` `_soleRackFor` `_tokensDeNombre` `applySimilarHint` `autoFillExitMatRows` `autoFillExitRows` `buildDocMap` `catBadge` `checkStock` `exportMovementsCSV` `exportProjectCSV` `normMT` `openEditMovModal` `openMonitorModal` `openRackDrawer` `openReassignModal` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiEntry` `syncExitRackAvail` `triggerSimilarCheck` `updateExitMatNameList` `updateMatLineNameList` `updateMatList` `validateExitRows` `validateTransferRows` |
| `nz` | 8009 | 1 | — | — |
| `openAttachModal` | 27289 | 12 | `_parseDocLinksList` `_renderAttachExistingDocs` `resetAttachDocBuilder` | `renderMovements` |
| `openCategorySettings` | 8154 | 3 | `abrirAjustesEn` | `_catHelperHtml` |
| `openEditMovModal` | 41478 | 69 | `_avisoDeAntiguedad` `_fillEditGapsFromHistory` `_movPorClave` `nt` `showToast` | `editSelectedMovement` `renderMovements` |
| `openEmailImport` | 34008 | 9 | — | — |
| `openIncomingModal` | 33079 | 79 | `_he` `_incFirstDocUrl` `_incSetCategory` `_incSyncDateMode` `_isoDate` `_privImgTag` `_syncEntryOffer` | `_emailImportAMano` `_incDupEditarLaQueExiste` `_markArrivedFromPopup` |
| `openLegal` | 41007 | 11 | `closeAccountMenu` | — |
| `openLockModal` | 32154 | 15 | `_proPitch` | `_candPulsado` |
| `openMediaPreview` | 31843 | 121 | `_dataUrlToBlob` `_fetchPrivateFile` `_he` `_releaseMediaPreviewBlob` | — |
| `openMonitorModal` | 32498 | 39 | `_renderMonitor` `_shrinkMonitorNames` `nt` | — |
| `openMoveContents` | 30502 | 174 | `_buildRackMap` `_escAttr` `_findLock` `_he` `_vacAviso` `_vacClave` `_vacDestinos` `_vacRedibujar` | `_repintarTrasReserva` `_vacAbrirDesdeEstante` `_vacSubmit` |
| `openMoveModal` | 14512 | 89 | `_equisMedir` `_focusMoveName` `_initMultiTransferSection` `_syncMoveTypeBarForRdw` `_todayIso` `_updateMoveSubmitState` `addExitRow` `addLocRow` `resetDocBuilder` `setModalType` | `_entryFromIncoming` `_escHacer` `_hmNuevo` `_rdwMoveFromDrawer` `exitSelectedStock` |
| `openRackDrawer` | 30181 | 145 | `_buildRackMap` `_findLock` `_he` `_pintarSiCambia` `_rdwBoton` `_rdwTitle` `_vacAbrirDesdeEstante` `nt` | `_escHacer` `_refreshOpenRackDrawer` `_repintarCajonSiProcede` |
| `openReassignModal` | 31306 | 56 | `_catOptions` `_findLock` `_he` `_normKey` `_raSyncDesde` `nt` | `_rdwReassignFromDrawer` |
| `openReportIssueModal` | 10749 | 15 | `_renderReportIssuePreview` | — |
| `openSettingsModal` | 19406 | 33 | `_clearRowModes` `_filterSettingsSidebar` `_loadSettings` `_pintarVersionAjustes` `_renderSettingsTab` | `_aiSetupFromEmail` `_nudgeSetUpNow` `_openSystemActivity` `abrirAjustesEn` |
| `openUserForm` | 36658 | 5 | `resetUserForm` | — |
| `openUsersModal` | 36464 | 5 | `_loadUsersTable` `resetUserForm` | — |
| `openWeekSchedule` | 36143 | 13 | `_isoDate` `_overdueThisWeek` `_thisWeeksDeliveries` `_weekArrivals` `showMorningPopup` `showToast` | — |
| `printSelectedLabels` | 13437 | 12 | `_labelsFromMovements` `_openLabels` `_selectedMovements` `showToast` | — |
| `qrBytes` | 34747 | 12 | — | `qrCodewords` |
| `qrCodewords` | 34768 | 48 | `qrBytes` `qrDatosDe` `qrEC` `qrVersionPara` | `qrMatriz` |
| `qrDatosDe` | 34741 | 4 | — | `qrCodewords` `qrVersionPara` |
| `qrEC` | 34710 | 11 | `qrGenPoly` `qrMul` | `qrCodewords` |
| `qrFormato` | 34952 | 8 | — | `qrGenerar` |
| `qrGenerar` | 34970 | 40 | `qrFormato` `qrMascara` `qrMatriz` `qrPenaliza` `qrVersionBits` | `qrSvg` |
| `qrGenPoly` | 34695 | 13 | `qrMul` | `qrEC` |
| `qrMascara` | 34894 | 12 | — | `qrGenerar` |
| `qrMatriz` | 34818 | 75 | `qrCodewords` | `qrGenerar` |
| `qrMul` | 34689 | 4 | — | `qrEC` `qrGenPoly` |
| `qrPenaliza` | 34907 | 44 | — | `qrGenerar` |
| `qrSvg` | 35014 | 19 | `qrGenerar` | `_labelQr` `_locLabelHtml` |
| `qrVersionBits` | 34961 | 7 | — | `qrGenerar` |
| `qrVersionPara` | 34760 | 7 | `qrDatosDe` | `qrCodewords` |
| `refreshCategoryDropdowns` | 8163 | 30 | `_catOptions` `_catOptionsElegir` `_refreshCatHelpers` | `_applyCfgChangeLocally` `closeModal` `loadDataFromGoogle` |
| `refreshDropdowns` | 29416 | 131 | `_recomputeCfgDeck` `normMT` `updateMatList` | `_applyCfgChangeLocally` `_applyMergeLocally` `_cfgAddValue` `_locBarra` `_locMarkDirty` `closeModal` `loadDataFromGoogle` |
| `refreshProjectDropdown` | 13956 | 7 | — | `loadDataFromGoogle` |
| `releaseEmptyReservationsConfirm` | 30002 | 28 | `_doUnlockMany` `_reservasActivas` `_showConfirm` `showToast` | — |
| `removeExitLocRowMat` | 17904 | 6 | `syncExitMatTotal` `syncExitRackAvail` | `addExitLocRowMat` |
| `removeExitMatLine` | 17870 | 8 | `updateMultiExitTotal` | `addExitMatLine` |
| `removeExitRow` | 14198 | 7 | `updateExitTotal` `validateExitRows` | `addExitRow` |
| `removeLocRow` | 14155 | 6 | `updateLocTotal` | `addLocRow` |
| `removeLocRowMat` | 17414 | 6 | `syncMatLineQty` | `addLocRowMat` |
| `removeMatLine` | 17391 | 7 | `updateMultiMatTotal` | `_matLineTpl` |
| `removeTransferRow` | 14389 | 13 | `renderTransferLocPicker` `validateTransferRows` | `addTransferRow` |
| `renderActiveUsers` | 41189 | 28 | `_displayRole` `_he` | `_pulseOk` `loadDataFromGoogle` `toggleAccountMenu` |
| `renderAll` | 32393 | 50 | `_activeTab` `_devolverLosQueSiguen` `_refrescarAjustesAbiertos` `_refreshMorningPopup` | `_alsoArrivedSave` `_aplicarStockDelServidor` `_doDeleteMovementRow` `_locMarkDirty` `_quitarMovimientosPorId` `_restoreMovement` `_shortStockFix` `_submitAttachmentYa` `_terminarPropagacion` `_vacSubmit` `loadDataFromGoogle` `saveEditMov` `saveIncomingItem` |
| `renderColHead` | 9131 | 8 | `_colCfg` `_colHeadRowHtml` `_fijarMinTabla` `_wireColEdit` | `_applyColumnPrefs` `renderStock` |
| `renderDocLinks` | 12353 | 42 | `_escAttr` `_he` `_privImgTag` `extractDriveId` | `renderMovements` |
| `renderHome` | 10516 | 109 | `_hmEsc` `_hmHoy` `_hmQuienSoy` | — |
| `renderIncoming` | 32855 | 4 | `renderIncomingTable` `renderIncomingWeekGrid` | — |
| `renderIncomingTable` | 32911 | 77 | `_he` `_incCamposBuscables` `_incIsOverdue` `_incRowHtml` `_isoDate` | `renderIncoming` |
| `renderIncomingWeekGrid` | 32860 | 42 | `_dayLabel` `_incItemHtml` `_incOnDay` `_isoDate` | `renderIncoming` |
| `renderMovements` | 12584 | 533 | `_buscarTambienEnElArchivo` `_celdaDeTarjeta` `_colHeadRowHtml` `_colHidden` `_colOrder` `_escAttr` `_fijarMinTabla` `_he` `_loadMoreMovements` `_movCanAct` `_movsMasNuevoPrimero` `_movsTodos` `_pintarSiCambia` `_sincronizarBotonFiltros` `_sincronizarTarjetasMov` `_syncMovSelectAll` `_updateMovActionBar` `_userCellHtml` `_visibleColCount` `_wireColEdit` `adjustIsDown` `catBadge` `deleteMovementRow` `displayName` `moveBadge` `normMT` `nt` `openAttachModal` `openEditMovModal` `renderDocLinks` `rowClass` `signoPorLaForma` `toggleMovSelect` | `_loadMoreMovements` `_loadOlderHistoryClicked` `_pintarGuardado` `_showMovementRows` `_spotMovementRows` |
| `renderProjectView` | 13964 | 67 | `_canSeeCosts` `_he` `_personLabel` `_statLabel` `adjustIsDown` `displayName` `normMT` `nt` `signoPorLaForma` `stockBadge` | — |
| `renderStats` | 11395 | 191 | `_alertasDeStock` `_buildStockDetailPanel` `_canSeeCosts` `_cifraPorUnidad` `_normKey` `_porUnidadDeMedida` `_reservasResumen` `_statLabel` `normMT` | `saveMonitorSettings` |
| `renderStock` | 11956 | 225 | `_boneyardMarca` `_catLabelFor` `_celdaDeTarjeta` `_colHidden` `_colOrder` `_colSuppressed` `_escAttr` `_he` `_levelsCell` `_lockLines` `_privImgTag` `_sincronizarTarjetas` `_stockLocks` `_stockState` `_updateStockSelectBar` `_visibleColCount` `buildDocMap` `catBadge` `extractDriveId` `locSummary` `nt` `renderColHead` `stockBadge` `toggleStockSelect` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `renderTransferLocPicker` | 14222 | 45 | `_escAttr` `_he` `_normKey` `_syncTransferSrcRacks` `addTransferRowFromChip` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `renderWarehouseMap` | 29642 | 191 | `_buildRackMap` `_classifyLocation` `_he` `_letterSort` `_locacionesHuerfanas` `_normKey` `_pintarSiCambia` `_puedeAbrirAjustes` `_reservasTiraHtml` `abrirAjustesEn` `nt` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `resetAttachDocBuilder` | 27811 | 6 | `addDocGroup` | `closeModal` `openAttachModal` |
| `resetColEdit` | 9213 | 24 | `_colCfg` `_defaultColOrder` `_h` `_ownsLabelKey` `_saveColView` `_showConfirm` `processMovement` `saveColumnPrefs` | — |
| `resetDocBuilder` | 27798 | 11 | `_docsPlegar` `addDocGroup` | `openMoveModal` |
| `resetUserForm` | 36802 | 14 | `_mostrarInvitar` `_userFormMsg` | `_guardarUsuario_` `openUserForm` `openUsersModal` |
| `rowClass` | 11120 | 4 | `normMT` | `renderMovements` |
| `runEmailImport` | 34032 | 78 | `_aiSetupFromEmail` `_btnBusy` `_btnLabel` `_emailImportAMano` `_h` `_he` `_humanErr` `_renderEmailDrafts` `parseIncomingEmail` `processMovement` | — |
| `saveEditMov` | 41548 | 113 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_clearMovSelection` `_h` `_humanErr` `_setModalBusy` `closeModal` `loadDataFromGoogle` `modifyMovement` `renderAll` `showToast` | — |
| `saveIncomingItem` | 33586 | 209 | `_btnBusy` `_btnDone` `_btnReset` `_busyRetry` `_entryFromIncoming` `_h` `_incAplicarLocal` `_incDupPreguntar` `_incDuplicados` `_limpiarNombre` `_ofrecerCorregirLaEntrada` `_readFileAsBase64` `_reloadWhenIdle` `_stripTags` `_todoAdd` `addIncoming` `closeModal` `processMovement` `renderAll` `showToast` `updateIncoming` | — |
| `saveMonitorSettings` | 32814 | 39 | `_h` `_qty` `_stripTags` `closeModal` `processMovement` `renderStats` `setMonitoredMaterials` `showToast` `updateMinStockBulk` | — |
| `saveUser` | 36897 | 31 | `_dominioParecido` `_guardarUsuario_` `_showConfirm` `_userFormMsg` | — |
| `setConnStatus` | 40313 | 133 | `_barraArriba` `_hideSplash` | `_pulseFail` `_pulseOk` `loadDataFromGoogle` |
| `setLoading` | 39166 | 9 | — | `loadDataFromGoogle` |
| `setModalType` | 14704 | 280 | `_ayudaDeNombres` `_boneyardSync` `_fueraOlvidar` `_initMultiExitSection` `_initMultiMatSection` `_initMultiTransferSection` `_marcarSitioDeFuera` `_origProjMostrar` `_plegarCamposSinUso` `_syncAdjustCount` `_syncMoveMatTotal` `checkStock` `updateMatList` | `_moveTypeBarClick` `openMoveModal` |
| `setRowMode` | 8459 | 6 | `_applyRowMode` | `_rowModeBarHtml` |
| `showMorningPopup` | 36220 | 54 | `_applyMorningGreeting` `_incEntryWhere` `_incItemHtml` `_incOnDay` `_overdueThisWeek` `_weekArrivals` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `showTab` | 11170 | 67 | `_basicPestanaFuera` `_clearMovSelection` `_clearRowModes` `_enTelefono` `_equisMedir` | `_hmNuevo` `_markArrivedFromPopup` `_restoreTab` `_showMovementRows` `submitMultiEntry` |
| `showToast` | 38937 | 107 | `_he` `_toastIgual` `dismissToast` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_cfgAddInline` `_cfgCardAction` `_clearErrorLog` `_commitImport` `_crearUbicacionYSeguir` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_eiSave` `_emailSaveAll` `_emptyTrash` `_emptyTrashSeguir` `_entryFromIncoming` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handlePhotoFiles` `_incDupEditarLaQueExiste` `_incomingDeleted` `_labelsPrint` `_loadOlderHistoryClicked` `_locCreate` `_locDelete` `_locLabelsPrint` `_locMarkDirty` `_marcarGuardando` `_markArrivedFromPopup` `_matBarra` `_mergeFailed` `_mismoSitio` `_moveTypeBarClick` `_ofrecerCorregirLaEntrada` `_onReportIssuePhotos` `_openSystemActivity` `_pmDirAdd` `_pmDirDelete` `_ponerUbicacion` `_propagarALaEntrada` `_quienGuardar` `_quitarFotoDeEstante` `_rebuildStockNow` `_refreshOpenRackDrawer` `_rehacerReserva` `_reservaImpide` `_resizeLogoFile` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_shortStockFix` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_terminarPropagacion` `_todoAdd` `_toggleBackup` `_turnOnInvariants` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_verLaEntradaDeLaEntrega` `_wizCommit` `_wizGenerate` `addDriveRef` `applySimilarHint` `autoFillExitMatRows` `deleteUserPermanently` `finishColEdit` `loadDataFromGoogle` `openEditMovModal` `openWeekSchedule` `printSelectedLabels` `releaseEmptyReservationsConfirm` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitAttachment` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` `wizValidate` |
| `signoPorLaForma` | 10987 | 3 | — | `renderMovements` `renderProjectView` |
| `stockBadge` | 11068 | 4 | `_he` `_stockState` | `renderProjectView` `renderStock` |
| `submitAttachment` | 26696 | 27 | `_collectDocGroups` `_showConfirm` `_submitAttachmentYa` `showToast` | — |
| `submitLockMaterial` | 32170 | 37 | `_btnBusy` `_btnLabel` `_h` `_rebuildLocksIndex` `_repintarCajonSiProcede` `_stripTags` `closeModal` `lockMaterial` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `submitMultiEntry` | 19041 | 358 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_cerrarYSeguir` `_collectDocGroups` `_entryTodoResolve` `_entryUnitCost` `_errorConocido` `_falloDeEntorno` `_h` `_labelsFromEntry` `_labelsFromMovements` `_limpiarGuardando` `_offerAlsoArrived` `_openLabels` `_pintarGuardado` `_primerGemelo` `_primeraUbicacionMala` `_qty` `_reabrirConLoEscrito` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiEntry` `closeModal` `nt` `processMovement` `showTab` `showToast` | — |
| `submitMultiExit` | 18904 | 136 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_entryTodoResolve` `_errorConocido` `_h` `_normKey` `_pintarGuardado` `_qty` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiExit` `closeModal` `processMovement` `showToast` | — |
| `submitReassign` | 31399 | 94 | `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_btnReset` `_errorConocido` `_h` `_isoDate` `_labelsFromMovements` `_openLabels` `_pintarGuardado` `_reloadWhenIdle` `_setModalBusy` `_stripTags` `closeModal` `processMovement` `reassignMaterial` `showToast` | — |
| `submitReportIssue` | 10794 | 27 | `_activeTab` `_btnBusy` `_btnLabel` `_h` `closeModal` `reportIssue` `showToast` | — |
| `switchSettingsTab` | 22884 | 21 | `_clearRowModes` `_limpiarAvisoAjustes` `_renderSettingsTab` | — |
| `syncExitMatTotal` | 17911 | 9 | `_qty` `_qtyText` `updateMultiExitTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `removeExitLocRowMat` |
| `syncExitRackAvail` | 18010 | 21 | `_findLock` `_normKey` `_qty` `nt` | `_applyExitMatSuggest` `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `addExitMatLine` `autoFillExitMatRows` `removeExitLocRowMat` |
| `syncMatLineQty` | 17421 | 12 | `_qty` `_qtyText` `updateMultiMatTotal` `updateNotifyPreview` | `_applyIncomingSuggest` `_applyMoveMaterial` `_attachMatLocQtyListener` `_entryFromIncoming` `addLocRowMat` `removeLocRowMat` |
| `toggleAccountMenu` | 41020 | 19 | `heartbeat` `renderActiveUsers` | `togglePresence` |
| `toggleCfgBell` | 28971 | 5 | — | — |
| `toggleColEdit` | 9162 | 5 | `_colCfg` `_setColBarMode` | — |
| `toggleDarkMode` | 39061 | 7 | `_setDarkUI` | — |
| `toggleDriveAttach` | 27591 | 10 | — | `addDocGroup` |
| `toggleEntrySameInfo` | 17380 | 10 | — | `_initMultiMatSection` |
| `toggleExitSameDestination` | 17795 | 8 | — | `_initMultiExitSection` |
| `toggleMovSelect` | 13320 | 7 | `_syncMovSelectAll` `_updateMovActionBar` | `renderMovements` |
| `toggleMovSelectAll` | 13331 | 10 | `_updateMovActionBar` | — |
| `togglePresence` | 41053 | 1 | `toggleAccountMenu` | — |
| `toggleReservasTira` | 29848 | 19 | — | — |
| `toggleSelectedUsers` | 36672 | 43 | `_acWrite` `_h` `_progFinDesactivados` `_progFinReactivados` `_progStart` `_renderUsersTable` `_selectedUsers` `_showConfirm` `_sysCachePut` `removeUser` `updateUser` | — |
| `toggleStockDetail` | 11634 | 4 | — | — |
| `toggleStockPanel` | 32479 | 4 | — | — |
| `toggleStockSelect` | 11640 | 6 | `_updateStockSelectBar` | `renderStock` |
| `toggleUsrSelect` | 36513 | 7 | `_syncUsrSelectAll` `_updateUsrActionBar` | `_renderUsersTable` |
| `toggleUsrSelectAll` | 36521 | 10 | `_updateUsrActionBar` | — |
| `triggerCameraCapture` | 27492 | 4 | — | `addDocGroup` |
| `triggerGalleryPick` | 27497 | 4 | — | `addDocGroup` |
| `triggerSimilarCheck` | 27903 | 47 | `_findSimilarMaterial` `nt` | — |
| `unlockMaterialConfirm` | 32227 | 32 | `_doUnlockMaterial` `_lockById` `_showConfirm` | `_resvImpideDialogo` |
| `updateExitMatNameList` | 18032 | 10 | `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addExitMatLine` |
| `updateExitTotal` | 14206 | 8 | `_qty` `_qtyText` | `addExitRow` `removeExitRow` |
| `updateLocTotal` | 14162 | 13 | `_qty` `_qtyText` `updateNotifyPreview` | `_applyAiResultToEntryModal` `addLocRow` `removeLocRow` |
| `updateMatLineNameList` | 17445 | 14 | `nt` | `_applyMoveMaterial` `_entryFromIncoming` `_matLineTpl` `addMatLine` |
| `updateMatList` | 27989 | 26 | `displayName` `nt` | `_applyAiResultToEntryModal` `refreshDropdowns` `setModalType` |
| `updateMultiExitTotal` | 17921 | 8 | `_qty` `_qtyText` | `_applyMoveMaterial` `_fillExitLinesFrom` `removeExitMatLine` `syncExitMatTotal` |
| `updateMultiMatTotal` | 17434 | 10 | `_qty` `_qtyText` | `_applyMoveMaterial` `_entryFromIncoming` `addMatLine` `removeMatLine` `syncMatLineQty` |
| `updateNotifyPreview` | 15315 | 36 | `_qty` `_qtyText` | `_applyAiResultToEntryModal` `addLocRow` `applySimilarHint` `autoExtractName` `syncMatLineQty` `updateLocTotal` |
| `validateExitRows` | 14488 | 22 | `_normKey` `_qty` `nt` | `addExitRow` `removeExitRow` |
| `validateTransferRows` | 14403 | 45 | `_findLock` `_normKey` `_qty` `_syncMoveMatTotal` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `wizCollect` | 9540 | 14 | `_wizPurga` | `wizFinish` `wizGo` |
| `wizFinish` | 9954 | 53 | `_btnBusy` `_btnLabel` `_he` `_wizSyncUsers` `loadDataFromGoogle` `saveSetupWizard` `showToast` `wizCollect` | `wizRender` |
| `wizGo` | 9529 | 8 | `wizCollect` `wizRender` `wizValidate` | `wizRender` |
| `wizRender` | 9572 | 113 | `_escAttr` `_he` `_wizAddEmpty` `_wizAddUserRow` `_wizDibuja` `_wizDrawUsers` `_wizGenerate` `_wizHd` `_wizLogoPick` `_wizPreset` `wizFinish` `wizGo` | `wizGo` `wizStart` |
| `wizStart` | 9521 | 7 | `wizRender` | `_handleNeedsSetup` `_offerSetupIfUnconfigured` |
| `wizValidate` | 9555 | 16 | `_wizNorm` `showToast` | `wizGo` |

