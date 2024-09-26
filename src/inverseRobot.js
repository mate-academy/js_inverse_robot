'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotProperties = Object.keys(robot);
  const robotValues = Object.values(robot);
  const inversedRobot = {};

  for (let i = 0; i < robotProperties.length; i++) {
    inversedRobot[robotValues[i]] = robotProperties[i];
  }

  if (Object.values(inversedRobot).length === robotProperties.length) {
    return inversedRobot;
  } else {
    return null;
  }
}

module.exports = inverseRobot;
