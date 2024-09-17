'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const mirrorObject = {};

  for (const robotKey in robot) {
    if (mirrorObject.hasOwnProperty(robot[robotKey])) {
      return null;
    }

    mirrorObject[robot[robotKey]] = robotKey;
  }

  return mirrorObject;
}

module.exports = inverseRobot;
